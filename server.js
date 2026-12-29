const path = require('path');
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const CHARACTERS = require('./data/characters');
const NPC_DEFS = require('./data/npcs');
const { STARTING_ROOMS, ROOM_DECK } = require('./data/rooms');
const CARDS = require('./data/cards');
const HAUNTS = require('./data/haunts');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/health', (_req, res) => {
  res.json({ ok: true, game: 'weizhuo-cabin' });
});

// 記憶體房間資料（可支援多個房間同時遊玩）
const rooms = new Map();

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}


function getCharStats(ch, variant = 'A') {
  if (ch && ch.variants) {
    const v = ch.variants[variant] || ch.variants.A;
    return v ? v.stats : null;
  }
  return ch ? ch.stats : null;
}

function generateRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  do {
    code = '';
    for (let i = 0; i < 5; i++) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
  } while (rooms.has(code));
  return code;
}

function rollBetrayalDice(count) {
  const n = Math.max(1, Math.min(8, Number(count) || 1));
  const faces = [0, 0, 1, 1, 2, 2]; // 經典山中小屋骰子：0/0/1/1/2/2
  const results = [];
  for (let i = 0; i < n; i++) {
    results.push(faces[Math.floor(Math.random() * faces.length)]);
  }
  const total = results.reduce((sum, v) => sum + v, 0);
  return { count: n, results, total };
}

function addLog(room, text, type = 'info') {
  room.logs.unshift({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    time: new Date().toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    text,
    type
  });
  if (room.logs.length > 60) room.logs.length = 60;
}

function createInitialRoom(hostPlayerId, hostName, socketId) {
  const code = generateRoomCode();
  const room = {
    code,
    phase: 'lobby', // lobby | explore | haunt | ended
    hostPlayerId,
    createdAt: Date.now(),
    players: [
      {
        playerId: hostPlayerId,
        socketId,
        name: hostName || '房主',
        characterId: null,
        variant: 'A',
        connected: true,
        floor: 'ground',
        x: 0,
        y: 0,
        statsIndex: { speed: 3, might: 3, sanity: 3, knowledge: 3 },
        cards: [],
        movesLeft: null,
        usedSpecials: [],
        alive: true
      }
    ],
    turnOrder: [],
    turnIndex: 0,
    round: 1,
    tiles: [], // 已揭露的房間
    roomDeck: [],
    decks: {
      event: [],
      item: [],
      omen: []
    },
    omenCount: 0,
    lastDice: null,
    lastCard: null,
    haunt: null, // { id, title, triggerText, traitorPlayerId, startedAt, progress }
    npcs: [], // 場上次要人物（作祟開始時自動召喚）
    logs: [],
    chat: []
  };
  addLog(room, `「${hostName || '房主'}」建立了房間 ${code}！`, 'system');
  rooms.set(code, room);
  return room;
}

function initGameState(room) {
  room.phase = 'explore';
  room.round = 1;
  room.omenCount = 0;
  room.lastDice = null;
  room.lastCard = null;
  room.haunt = null;
  room.npcs = [];

  room.tiles = STARTING_ROOMS.map((t) => ({ ...t }));
  room.roomDeck = shuffle(ROOM_DECK);
  room.decks = {
    event: shuffle(CARDS.event),
    item: shuffle(CARDS.item),
    omen: shuffle(CARDS.omen)
  };

  room.players.forEach((p) => {
    const ch = CHARACTERS.find((c) => c.id === p.characterId) || CHARACTERS[0];
    p.characterId = ch.id;
    p.floor = 'ground';
    p.x = 0;
    p.y = 0;
    p.alive = true;
    p.cards = [];
    p.movesLeft = null;
    p.usedSpecials = [];
    const stats = getCharStats(ch, p.variant);
    p.statsIndex = {
      speed: stats.speed.start,
      might: stats.might.start,
      sanity: stats.sanity.start,
      knowledge: stats.knowledge.start
    };
  });

  room.turnOrder = shuffle(room.players.map((p) => p.playerId));
  room.turnIndex = 0;
  addLog(room, `遊戲開始！大家一起踏進了廢棄桌遊店「圍桌小屋」。`, 'system');
  const firstPlayer = room.players.find((p) => p.playerId === room.turnOrder[0]);
  if (firstPlayer) {
    addLog(room, `輪到「${firstPlayer.name}」的回合。`, 'turn');
  }
}

function triggerHaunt(room, triggeringPlayer, forcedHauntId = null) {
  if (room.phase === 'haunt') return;
  const ch = CHARACTERS.find((c) => c.id === triggeringPlayer.characterId);
  const hauntDef =
    (forcedHauntId && HAUNTS.find((h) => h.id === forcedHauntId)) ||
    (ch && HAUNTS.find((h) => h.id === ch.hauntId)) ||
    HAUNTS[Math.floor(Math.random() * HAUNTS.length)];

  room.phase = 'haunt';
  room.haunt = {
    id: hauntDef.id,
    title: hauntDef.title,
    triggerText: hauntDef.triggerText,
    traitorPlayerId: triggeringPlayer.playerId,
    startedAt: Date.now()
  };

  // 召喚該劇本專屬的次要人物（NPC）
  room.npcs = hauntDef.secondaryNpcs.map((entry, idx) => {
    const def = NPC_DEFS[entry.npcId];
    return {
      instanceId: `npc_${idx}_${entry.npcId}`,
      npcId: entry.npcId,
      name: def ? def.name : entry.npcId,
      avatar: def ? def.avatar : '❓',
      image: def ? def.image : null,
      owner: def ? def.owner : 'traitor',
      speed: def ? def.speed : 3,
      power: def ? def.power : 3,
      hp: def ? def.hp : 3,
      maxHp: def ? def.maxHp : 3,
      description: def ? def.description : '',
      quotes: def ? def.quotes : [],
      floor: entry.floor || 'ground',
      x: entry.x || 0,
      y: entry.y || 0,
      lastQuote: ''
    };
  });

  addLog(room, `🚨 作祟觸發！《${hauntDef.title}》開始了！`, 'haunt');
  addLog(room, hauntDef.triggerText, 'haunt');
  addLog(room, `秘密手冊已分別私訊給「叛徒」與「生存者」，請點開「秘密手冊」分頁查看！`, 'system');
  if (room.npcs.length > 0) {
    addLog(room, `次要人物登場：${room.npcs.map((n) => `${n.avatar}${n.name}`).join('、')}`, 'npc');
  }
}

function drawCard(room, type) {
  const deck = room.decks[type];
  if (!deck) return null;
  if (deck.length === 0) {
    // 牌庫抽完後自動重洗
    room.decks[type] = shuffle(CARDS[type]);
  }
  return room.decks[type].pop();
}

function findTile(room, floor, x, y) {
  return room.tiles.find((t) => t.floor === floor && t.x === x && t.y === y);
}

function pickWeightedRoomIndex(deck, floor) {
  const candidates = [];
  let totalWeight = 0;
  for (let i = 0; i < deck.length; i++) {
    if (deck[i].floors.includes(floor)) {
      const w = Number(deck[i].weight) || 1;
      candidates.push({ idx: i, w });
      totalWeight += w;
    }
  }
  if (candidates.length === 0) return -1;
  let r = Math.random() * totalWeight;
  for (const c of candidates) {
    r -= c.w;
    if (r <= 0) return c.idx;
  }
  return candidates[candidates.length - 1].idx;
}

function revealRoomTile(room, floor, x, y) {
  const existing = findTile(room, floor, x, y);
  if (existing) return { tile: existing, isNew: false };

  const deckIdx = pickWeightedRoomIndex(room.roomDeck, floor);
  if (deckIdx === -1) {
    // 該樓層牌抽完時的通用空房間（不會強制中斷移動）
    const fallback = {
      id: `extra_${floor}_${x}_${y}`,
      image: null,
      name: floor === 'upper' ? '空蕩包廂' : floor === 'basement' ? '角落儲藏區' : '閒置桌區',
      floor,
      x,
      y,
      icon: '🏚️',
      cardType: null,
      triggered: true,
      description: '積滿灰塵的空房間，可以直接繼續通行。',
      isStairs: false,
      special: null,
      connectsTo: null
    };
    room.tiles.push(fallback);
    return { tile: fallback, isNew: true };
  }

  const [drawn] = room.roomDeck.splice(deckIdx, 1);
  const newTile = {
    id: drawn.id,
    image: drawn.image || null,
    name: drawn.name,
    floor,
    x,
    y,
    icon: drawn.icon,
    cardType: drawn.cardType,
    triggered: drawn.cardType === null,
    description: drawn.description,
    isStairs: Boolean(drawn.isStairs),
    special: drawn.special || null,
    connectsTo: drawn.connectsTo ? { ...drawn.connectsTo } : null
  };
  room.tiles.push(newTile);

  // 若開出了「老舊貨梯」，讓地下室倉儲口也能雙向搭貨梯回這一格！
  if (newTile.id === 'r_elevator') {
    const base = findTile(room, 'basement', 0, 0);
    if (base) {
      base.connectsTo = {
        floor: newTile.floor,
        x: newTile.x,
        y: newTile.y,
        label: '搭貨梯回樓上'
      };
    }
    addLog(room, `🎉 發現了【🛗 老舊貨梯】！現在可以雙向直達地下室倉儲口了！`, 'system');
  }
  if (newTile.id === 'r_collapsed_floor') {
    addLog(room, `⚠️ 發現了【🕳️ 塌陷的木地板】！現在可以從這裡滑進地下室倉儲口！`, 'system');
  }

  return { tile: newTile, isNew: true };
}

/**
 * 關鍵保密函式：
 * 依照每個玩家自己的身分組裝專屬狀態快照，
 * 叛徒只會拿到 traitorGuide，生存者只會拿到 survivorGuide。
 */
function buildStateForPlayer(room, playerId) {
  const isHaunt = room.phase === 'haunt' || room.phase === 'ended';
  const hauntDef = isHaunt && room.haunt ? HAUNTS.find((h) => h.id === room.haunt.id) : null;
  const isTraitor = Boolean(isHaunt && room.haunt && room.haunt.traitorPlayerId === playerId);

  let secretManual = null;
  if (hauntDef) {
    secretManual = {
      hauntId: hauntDef.id,
      title: hauntDef.title,
      triggerText: hauntDef.triggerText,
      isTraitor,
      guide: isTraitor ? hauntDef.traitorGuide : hauntDef.survivorGuide
    };
  }

  return {
    code: room.code,
    phase: room.phase,
    hostPlayerId: room.hostPlayerId,
    round: room.round,
    turnOrder: room.turnOrder,
    currentTurnPlayerId: room.turnOrder[room.turnIndex] || null,
    omenCount: room.omenCount,
    remainingRoomsCount: room.roomDeck.length,
    players: room.players.map((p) => ({
      playerId: p.playerId,
      name: p.name,
      characterId: p.characterId,
      variant: p.variant || 'A',
      connected: p.connected,
      floor: p.floor,
      x: p.x,
      y: p.y,
      statsIndex: p.statsIndex,
      cards: p.cards,
      movesLeft: p.movesLeft,
      usedSpecials: p.usedSpecials || [],
      alive: p.alive,
      // 作祟階段公開誰是叛徒（符合原版山中小屋作祟揭露規則；若要改成隱藏叛徒也可在這裡遮罩）
      isTraitor: isHaunt && room.haunt ? room.haunt.traitorPlayerId === p.playerId : false
    })),
    tiles: room.tiles,
    npcs: room.npcs,
    lastDice: room.lastDice,
    lastCard: room.lastCard,
    hauntSummary: room.haunt
      ? {
          id: room.haunt.id,
          title: room.haunt.title,
          triggerText: room.haunt.triggerText
        }
      : null,
    secretManual,
    logs: room.logs.slice(0, 30),
    chat: room.chat.slice(-40),
    meta: {
      characters: CHARACTERS,
      hauntOptions: HAUNTS.map((h) => ({ id: h.id, title: h.title, linkedCharacterId: h.linkedCharacterId }))
    }
  };
}

function broadcastRoom(room) {
  for (const p of room.players) {
    if (p.socketId) {
      io.to(p.socketId).emit('room:state', buildStateForPlayer(room, p.playerId));
    }
  }
}

function findPlayerContext(socketId) {
  for (const room of rooms.values()) {
    const player = room.players.find((p) => p.socketId === socketId);
    if (player) return { room, player };
  }
  return null;
}


function adjustPlayerStat(room, player, stat, delta, reasonText) {
  const next = Math.max(0, Math.min(7, (player.statsIndex[stat] ?? 3) + delta));
  player.statsIndex[stat] = next;
  const labels = { speed: '速度', might: '力量', sanity: '理智', knowledge: '知識' };
  const ch = CHARACTERS.find((c) => c.id === player.characterId);
  const st = getCharStats(ch, player.variant);
  const val = st ? st[stat].track[next] : next;
  addLog(room, `${reasonText ? reasonText + '：' : ''}「${player.name}」的${labels[stat]}變為 ${val}。`, 'stat');
}

function performCardDraw(room, player, type, autoTriggered = false) {
  if (!['event', 'item', 'omen'].includes(type)) return null;
  const card = drawCard(room, type);
  if (!card) return null;
  const typeNames = { event: '事件', item: '道具', omen: '預兆' };

  room.lastCard = {
    playerName: player.name,
    type,
    typeName: typeNames[type],
    autoTriggered,
    ...card,
    time: Date.now()
  };

  if (type === 'item' || type === 'omen') {
    player.cards.push({ id: card.id, name: card.name, icon: card.icon, type });
  }

  addLog(
    room,
    `🃏${autoTriggered ? '（自動抽牌）' : ''}「${player.name}」抽到了${typeNames[type]}卡【${card.icon} ${card.name}】`,
    type
  );

  if (type === 'omen' && room.phase === 'explore') {
    room.omenCount += 1;
    const hauntRoll = rollBetrayalDice(6);
    room.lastDice = {
      playerName: player.name,
      reason: `作祟檢定（需 ≥ ${room.omenCount}）`,
      ...hauntRoll,
      time: Date.now()
    };
    addLog(
      room,
      `🔮 預兆累積：${room.omenCount}。作祟檢定擲出 [${hauntRoll.results.join(', ')}] ＝ ${hauntRoll.total} 點。`,
      'omen'
    );
    if (hauntRoll.total < room.omenCount) {
      triggerHaunt(room, player);
    } else {
      addLog(room, `暫時平安無事…但氣氛越來越詭異了。`, 'info');
    }
  }
  return card;
}

io.on('connection', (socket) => {
  // 1. 建立房間
  socket.on('room:create', ({ playerId, name }, cb) => {
    const safeName = String(name || '').trim().slice(0, 20) || '房主';
    const pid = String(playerId || socket.id);
    const room = createInitialRoom(pid, safeName, socket.id);
    socket.join(room.code);
    if (cb) cb({ ok: true, code: room.code });
    broadcastRoom(room);
  });

  // 2. 加入 / 斷線重連房間
  socket.on('room:join', ({ code, playerId, name }, cb) => {
    const roomCode = String(code || '').trim().toUpperCase();
    const room = rooms.get(roomCode);
    if (!room) {
      if (cb) cb({ ok: false, error: `找不到房間「${roomCode}」，請確認房號是否正確。` });
      return;
    }

    const pid = String(playerId || socket.id);
    const safeName = String(name || '').trim().slice(0, 20) || '旅人';
    let player = room.players.find((p) => p.playerId === pid);

    if (player) {
      // 重連
      player.socketId = socket.id;
      player.connected = true;
      if (safeName) player.name = safeName;
      addLog(room, `「${player.name}」重新連線回到房間。`, 'system');
    } else {
      if (room.players.length >= 6) {
        if (cb) cb({ ok: false, error: '房間已滿（最多 6 人）。' });
        return;
      }
      if (room.phase !== 'lobby') {
        if (cb) cb({ ok: false, error: '遊戲已經開始了，無法中途加入新玩家。' });
        return;
      }
      player = {
        playerId: pid,
        socketId: socket.id,
        name: safeName,
        characterId: null,
        variant: 'A',
        connected: true,
        floor: 'ground',
        x: 0,
        y: 0,
        statsIndex: { speed: 3, might: 3, sanity: 3, knowledge: 3 },
        cards: [],
        movesLeft: null,
        usedSpecials: [],
        alive: true
      };
      room.players.push(player);
      addLog(room, `「${safeName}」加入了房間！`, 'system');
    }

    socket.join(room.code);
    if (cb) cb({ ok: true, code: room.code });
    broadcastRoom(room);
  });

  // 3. 選擇角色（不重複）
  socket.on('lobby:selectCharacter', ({ characterId, variant }) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx || ctx.room.phase !== 'lobby') return;
    const { room, player } = ctx;
    const exists = CHARACTERS.some((c) => c.id === characterId);
    if (!exists) return;
    const taken = room.players.some((p) => p.playerId !== player.playerId && p.characterId === characterId);
    if (taken) return;

    const chosenVariant = variant === 'B' ? 'B' : 'A';
    player.characterId = characterId;
    player.variant = chosenVariant;
    const ch = CHARACTERS.find((c) => c.id === characterId);
    addLog(room, `「${player.name}」選擇了 ${ch.avatar} ${ch.name}（${chosenVariant} 面）。`, 'info');
    broadcastRoom(room);
  });

  // 4. 房主開始遊戲
  socket.on('game:start', (_, cb) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx) return;
    const { room, player } = ctx;
    if (player.playerId !== room.hostPlayerId) {
      if (cb) cb({ ok: false, error: '只有房主可以開始遊戲。' });
      return;
    }
    if (room.players.length < 1) {
      if (cb) cb({ ok: false, error: '至少需要 1 位玩家。' });
      return;
    }
    // 未選角者自動補上剩餘角色
    for (const p of room.players) {
      if (!p.characterId) {
        const free = CHARACTERS.find((c) => !room.players.some((x) => x.characterId === c.id));
        p.characterId = free ? free.id : CHARACTERS[0].id;
      }
    }
    initGameState(room);
    if (cb) cb({ ok: true });
    broadcastRoom(room);
  });

  // 4.5 擲移動骰（顆數＝目前速度值，最少可走 1 步）
  socket.on('game:rollMove', (_, cb) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx || (ctx.room.phase !== 'explore' && ctx.room.phase !== 'haunt')) return;
    const { room, player } = ctx;
    if (player.movesLeft !== null) {
      if (cb) cb({ ok: false, error: '本回合已經擲過移動骰囉！' });
      return;
    }
    const ch = CHARACTERS.find((c) => c.id === player.characterId);
    const st = getCharStats(ch, player.variant);
    const speedVal = st ? st.speed.track[player.statsIndex.speed ?? 3] : 3;
    const res = rollBetrayalDice(Math.max(1, speedVal));
    const steps = Math.max(1, res.total);
    player.movesLeft = steps;
    room.lastDice = {
      playerName: player.name,
      reason: `移動骰（速度 ${speedVal} 顆 → ${steps} 步）`,
      ...res,
      time: Date.now()
    };
    addLog(room, `🥾「${player.name}」擲移動骰 [${res.results.join(', ')}] ＝ ${res.total} → 本回合可移動 ${steps} 步！`, 'dice');
    if (cb) cb({ ok: true, steps });
    broadcastRoom(room);
  });

  // 5. 移動或探索新房間（空房間/已觸發房間可繼續走；未觸發的事件/道具/預兆房會自動抽牌並立刻停下！）
  socket.on('game:move', ({ dx, dy, useConnector }, cb) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx || (ctx.room.phase !== 'explore' && ctx.room.phase !== 'haunt')) return;
    const { room, player } = ctx;

    if (player.movesLeft === null || player.movesLeft <= 0) {
      if (cb) cb({ ok: false, error: player.movesLeft === null ? '請先點「擲移動骰」決定本回合步數！' : '本回合移動步數已用完，請結束回合。' });
      return;
    }

    // 透過目前所在房間的樓梯 / 貨梯 / 破洞切換樓層
    if (useConnector) {
      const curTile = findTile(room, player.floor, player.x, player.y);
      if (!curTile || !curTile.connectsTo) {
        if (cb) cb({ ok: false, error: '目前這間房間沒有通往其他樓層的通道。' });
        return;
      }
      const dst = curTile.connectsTo;
      player.floor = dst.floor;
      player.x = dst.x;
      player.y = dst.y;
      player.movesLeft -= 1;
      const dstTile = findTile(room, dst.floor, dst.x, dst.y);
      addLog(
        room,
        `「${player.name}」透過【${curTile.icon} ${curTile.name}】前往了【${dstTile ? dstTile.icon + ' ' + dstTile.name : dst.floor}】（剩餘 ${player.movesLeft} 步）。`,
        'move'
      );
      if (cb) cb({ ok: true, floor: dst.floor });
      broadcastRoom(room);
      return;
    }

    const stepX = Math.max(-1, Math.min(1, Number(dx) || 0));
    const stepY = Math.max(-1, Math.min(1, Number(dy) || 0));
    if (Math.abs(stepX) + Math.abs(stepY) !== 1) return;

    const nx = Math.max(-3, Math.min(3, player.x + stepX));
    const ny = Math.max(-3, Math.min(3, player.y + stepY));
    if (nx === player.x && ny === player.y) return;

    player.x = nx;
    player.y = ny;
    player.movesLeft -= 1;

    const { tile, isNew } = revealRoomTile(room, player.floor, nx, ny);
    const shouldTrigger = Boolean(tile.cardType && ['event', 'item', 'omen'].includes(tile.cardType) && !tile.triggered);

    if (shouldTrigger) {
      tile.triggered = true;
      player.movesLeft = 0; // ★ 遇到未觸發的事件/道具/預兆房立刻停下腳步！
      addLog(
        room,
        `「${player.name}」${isNew ? '發現並進入' : '進入'}了【${tile.icon} ${tile.name}】，自動觸發抽牌並停下腳步！`,
        'move'
      );
      performCardDraw(room, player, tile.cardType, true);
    } else if (isNew) {
      addLog(
        room,
        `「${player.name}」推開門，發現了空房間【${tile.icon} ${tile.name}】（可繼續移動，剩餘 ${player.movesLeft} 步）。`,
        'move'
      );
    } else {
      addLog(
        room,
        `「${player.name}」經過【${tile.icon} ${tile.name}】（可繼續移動，剩餘 ${player.movesLeft} 步）。`,
        'move'
      );
    }
    if (cb) cb({ ok: true });
    broadcastRoom(room);
  });

  // 5.5 觸發房間特殊功能
  socket.on('game:useRoomSpecial', (_, cb) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx || (ctx.room.phase !== 'explore' && ctx.room.phase !== 'haunt')) return;
    const { room, player } = ctx;
    const tile = findTile(room, player.floor, player.x, player.y);
    if (!tile || !tile.special) return;

    const sp = tile.special;
    player.usedSpecials = player.usedSpecials || [];
    if (sp.oncePerPlayer && player.usedSpecials.includes(tile.id)) {
      if (cb) cb({ ok: false, error: '你在這間房間已經使用過特殊功能囉！' });
      return;
    }

    if (sp.oncePerPlayer) player.usedSpecials.push(tile.id);

    if (sp.id === 'drink_boba') {
      const good = Math.random() < 0.5;
      adjustPlayerStat(room, player, 'sanity', good ? 1 : -1, good ? '🧋 神秘珍奶竟然還很好喝！' : '🧋 珍珠硬得像骰子一樣咬到牙痛…');
    } else if (sp.id === 'nap_sofa') {
      adjustPlayerStat(room, player, 'sanity', 1, '🛋️ 在隔音包廂偷瞇一下，舒服多了');
    } else if (sp.id === 'study_board') {
      adjustPlayerStat(room, player, 'knowledge', 1, '📊 研究完黑歷史戰績表，茅塞頓開');
    } else if (sp.id === 'grab_lucky_die') {
      adjustPlayerStat(room, player, 'speed', 1, '🎲 撈到一顆超順手的幸運骰');
    } else if (sp.id === 'touch_mint_box') {
      adjustPlayerStat(room, player, 'sanity', -1, '✨ 忍不住摸了絕版未拆封盒，良心有點痛');
      performCardDraw(room, player, 'item', true);
    } else if (sp.id === 'slap_fuse_box') {
      const roll = rollBetrayalDice(3);
      room.lastDice = { playerName: player.name, reason: '拍總電箱（知識 3 顆，需 ≥ 3）', ...roll, time: Date.now() };
      if (roll.total >= 3) {
        adjustPlayerStat(room, player, 'speed', 1, `⚡ 電箱亮了！（擲出 ${roll.total}）`);
      } else {
        adjustPlayerStat(room, player, 'sanity', -1, `⚡ 被小電了一下！（擲出 ${roll.total}）`);
      }
    } else if (sp.id === 'peek_deck') {
      const next = room.roomDeck[0];
      if (next) {
        addLog(room, `🕵️「${player.name}」偷看了庫存清單，下一間未探索房間是【${next.icon} ${next.name}】！`, 'info');
      } else {
        addLog(room, `🕵️ 庫存清單已經空了，所有房間都快翻完了！`, 'info');
      }
    }
    if (cb) cb({ ok: true });
    broadcastRoom(room);
  });

  // 6. 調整屬性滑軌
  socket.on('game:adjustStat', ({ stat, delta }) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx) return;
    const { room, player } = ctx;
    if (!['speed', 'might', 'sanity', 'knowledge'].includes(stat)) return;
    const d = delta > 0 ? 1 : -1;
    const next = Math.max(0, Math.min(7, (player.statsIndex[stat] ?? 3) + d));
    if (next === player.statsIndex[stat]) return;
    player.statsIndex[stat] = next;

    const labels = { speed: '速度', might: '力量', sanity: '理智', knowledge: '知識' };
    const ch = CHARACTERS.find((c) => c.id === player.characterId);
    const st = getCharStats(ch, player.variant); const val = st ? st[stat].track[next] : next;
    addLog(room, `「${player.name}」的${labels[stat]}調整為 ${val}（格數 ${next}/7）。`, 'stat');
    broadcastRoom(room);
  });

  // 7. 擲骰（山中小屋 0/1/2 特殊骰）
  socket.on('game:rollDice', ({ count, reason }) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx) return;
    const { room, player } = ctx;
    const res = rollBetrayalDice(count);
    const label = String(reason || '一般檢定').slice(0, 20);
    room.lastDice = {
      playerName: player.name,
      reason: label,
      ...res,
      time: Date.now()
    };
    addLog(room, `🎲「${player.name}」進行【${label}】擲出 ${res.count} 顆骰：[${res.results.join(', ')}] ＝ ${res.total} 點`, 'dice');
    broadcastRoom(room);
  });

  // 8. 手動補抽牌（事件 / 道具 / 預兆）
  socket.on('game:drawCard', ({ type }) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx) return;
    const { room, player } = ctx;
    performCardDraw(room, player, type, false);
    broadcastRoom(room);
  });

  // 9. 測試/房主手動觸發指定作祟劇本
  socket.on('game:triggerHauntTest', ({ hauntId }) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx) return;
    const { room, player } = ctx;
    if (room.phase === 'lobby') return;
    triggerHaunt(room, player, hauntId || null);
    broadcastRoom(room);
  });

  // 10. 結束回合
  socket.on('game:endTurn', () => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx || (ctx.room.phase !== 'explore' && ctx.room.phase !== 'haunt')) return;
    const { room } = ctx;
    if (room.turnOrder.length === 0) return;

    room.turnIndex = (room.turnIndex + 1) % room.turnOrder.length;
    if (room.turnIndex === 0) room.round += 1;
    const nextPlayer = room.players.find((p) => p.playerId === room.turnOrder[room.turnIndex]);
    if (nextPlayer) nextPlayer.movesLeft = null;
    addLog(room, `⏭ 進入第 ${room.round} 輪，輪到「${nextPlayer ? nextPlayer.name : '下一位'}」行動（請先擲移動骰）。`, 'turn');
    broadcastRoom(room);
  });

  // 11. 操作次要人物（NPC）— 移動 / 調整血量 / 發送台詞
  socket.on('npc:move', ({ instanceId, dx, dy, targetFloor }) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx || ctx.room.phase !== 'haunt') return;
    const { room, player } = ctx;
    const npc = room.npcs.find((n) => n.instanceId === instanceId);
    if (!npc) return;

    const isTraitor = room.haunt && room.haunt.traitorPlayerId === player.playerId;
    const isHost = player.playerId === room.hostPlayerId;
    if (npc.owner === 'traitor' && !isTraitor && !isHost) return;

    if (targetFloor && ['upper', 'ground', 'basement'].includes(targetFloor)) {
      npc.floor = targetFloor;
      npc.x = 0;
      npc.y = 0;
      addLog(room, `${npc.avatar} ${npc.name} 移動到了樓層【${targetFloor}】。`, 'npc');
    } else {
      npc.x = Math.max(-3, Math.min(3, npc.x + (Math.max(-1, Math.min(1, Number(dx) || 0)))));
      npc.y = Math.max(-3, Math.min(3, npc.y + (Math.max(-1, Math.min(1, Number(dy) || 0)))));
      const { tile } = revealRoomTile(room, npc.floor, npc.x, npc.y);
      addLog(room, `${npc.avatar} ${npc.name} 移動到了【${tile.icon} ${tile.name}】。`, 'npc');
    }
    broadcastRoom(room);
  });

  socket.on('npc:adjustHp', ({ instanceId, delta }) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx || ctx.room.phase !== 'haunt') return;
    const { room } = ctx;
    const npc = room.npcs.find((n) => n.instanceId === instanceId);
    if (!npc) return;
    npc.hp = Math.max(0, Math.min(npc.maxHp, npc.hp + (delta > 0 ? 1 : -1)));
    addLog(room, `${npc.avatar} ${npc.name} 狀態值變為 ${npc.hp}/${npc.maxHp}。`, 'npc');
    broadcastRoom(room);
  });

  socket.on('npc:say', ({ instanceId }) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx || ctx.room.phase !== 'haunt') return;
    const { room } = ctx;
    const npc = room.npcs.find((n) => n.instanceId === instanceId);
    if (!npc || !npc.quotes.length) return;
    const quote = npc.quotes[Math.floor(Math.random() * npc.quotes.length)];
    npc.lastQuote = quote;
    addLog(room, `${npc.avatar} ${npc.name}：${quote}`, 'npc');
    broadcastRoom(room);
  });

  // 12. 重開一局（保留房間與玩家）
  socket.on('game:resetToLobby', () => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx) return;
    const { room, player } = ctx;
    if (player.playerId !== room.hostPlayerId) return;
    room.phase = 'lobby';
    room.haunt = null;
    room.npcs = [];
    room.lastCard = null;
    room.lastDice = null;
    addLog(room, `房主重置了房間，回到選角大廳。`, 'system');
    broadcastRoom(room);
  });

  // 13. 聊天訊息
  socket.on('chat:send', ({ text }) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx) return;
    const { room, player } = ctx;
    const msg = String(text || '').trim().slice(0, 140);
    if (!msg) return;
    room.chat.push({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      sender: player.name,
      text: msg,
      time: new Date().toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit' })
    });
    if (room.chat.length > 60) room.chat.shift();
    broadcastRoom(room);
  });

  socket.on('disconnect', () => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx) return;
    const { room, player } = ctx;
    player.connected = false;
    player.socketId = null;
    addLog(room, `「${player.name}」暫時離線了。`, 'system');
    broadcastRoom(room);
  });
});

server.listen(PORT, () => {
  console.log(`圍桌小屋伺服器已啟動：http://localhost:${PORT}`);
});
