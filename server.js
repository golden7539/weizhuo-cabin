const path = require('path');
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const CHARACTERS = require('./data/characters');
const NPC_DEFS = require('./data/npcs');
const { STARTING_ROOMS, ROOM_DECK } = require('./data/rooms');
const CARDS = require('./data/cards');
const HAUNTS = require('./data/haunts');
const { resolveHauntId } = require('./data/hauntMatrix');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.get('/health', (_req, res) => res.json({ ok: true, game: 'weizhuo-cabin' }));

const rooms = new Map();

const DIRS = {
  N: { dx: 0, dy: -1, opp: 'S', label: '北（上）' },
  E: { dx: 1, dy: 0, opp: 'W', label: '東（右）' },
  S: { dx: 0, dy: 1, opp: 'N', label: '南（下）' },
  W: { dx: -1, dy: 0, opp: 'E', label: '西（左）' }
};

function dirFromDelta(dx, dy) {
  if (dx === 0 && dy === -1) return 'N';
  if (dx === 1 && dy === 0) return 'E';
  if (dx === 0 && dy === 1) return 'S';
  if (dx === -1 && dy === 0) return 'W';
  return null;
}

function rotateDoorsCW(doors, steps = 1) {
  let d = { N: Boolean(doors.N), E: Boolean(doors.E), S: Boolean(doors.S), W: Boolean(doors.W) };
  const s = ((Number(steps) || 0) % 4 + 4) % 4;
  for (let i = 0; i < s; i++) {
    d = { N: d.W, E: d.N, S: d.E, W: d.S };
  }
  return d;
}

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
    for (let i = 0; i < 5; i++) code += chars[Math.floor(Math.random() * chars.length)];
  } while (rooms.has(code));
  return code;
}

function rollBetrayalDice(count) {
  const n = Math.max(1, Math.min(8, Number(count) || 1));
  const faces = [0, 0, 1, 1, 2, 2];
  const results = [];
  for (let i = 0; i < n; i++) results.push(faces[Math.floor(Math.random() * faces.length)]);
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
    phase: 'lobby',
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
        cards: [], // 保存所有已獲得的道具/預兆/事件卡（含完整效果）
        movesLeft: null,
        usedSpecials: [],
        hideStats: false, // 若劇本或道具有隱藏能力需求可設為 true
        hideStatsLabel: '',
        alive: true
      }
    ],
    turnOrder: [],
    turnIndex: 0,
    round: 1,
    tiles: [],
    roomDeck: [],
    pendingTile: null, // 新開房間等待玩家旋轉對接門 { playerId, floor, x, y, requiredDoor, tile, rotation }
    decks: { event: [], item: [], omen: [] },
    omenCount: 0,
    lastDice: null,
    lastCard: null,
    haunt: null,
    npcs: [],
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
  room.pendingTile = null;

  room.tiles = STARTING_ROOMS.map((t) => ({
    ...t,
    doors: t.doors ? { ...t.doors } : { N: true, E: true, S: true, W: true },
    connectsTo: t.connectsTo ? { ...t.connectsTo } : null
  }));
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
    p.hideStats = false;
    p.hideStatsLabel = '';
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
  addLog(room, `遊戲開始！大家從【🚪 入口門口】踏進了廢棄桌遊店「圍桌小屋」。`, 'system');
  const firstPlayer = room.players.find((p) => p.playerId === room.turnOrder[0]);
  if (firstPlayer) addLog(room, `輪到「${firstPlayer.name}」的回合（請先擲移動骰）。`, 'turn');
}


function pickFloorTile(room, floor, excludeKeys = new Set()) {
  const candidates = room.tiles.filter((t) => t.floor === floor && !excludeKeys.has(`${t.floor}:${t.x},${t.y}`));
  if (candidates.length === 0) return null;
  // Prefer non-entrance interesting rooms when available
  const preferred = candidates.filter((t) => t.id !== 'start_entrance');
  const pool = preferred.length > 0 ? preferred : candidates;
  return pool[Math.floor(Math.random() * pool.length)];
}

function buildHauntTargets(room, hauntDef, triggeringPlayer, cfg) {
  const isCoop = Boolean(hauntDef.coop);
  const statLabels = { speed: '速度', might: '力量', sanity: '理智', knowledge: '知識' };
  const usedSurv = new Set([`${triggeringPlayer.floor}:${triggeringPlayer.x},${triggeringPlayer.y}`]);
  const usedTrai = new Set([`${triggeringPlayer.floor}:${triggeringPlayer.x},${triggeringPlayer.y}`]);
  const floors = ['ground', 'upper', 'basement'];

  const survCount = isCoop ? 3 : 3;
  const survivorTargets = [];
  for (let i = 0; i < survCount; i++) {
    const fl = floors[i % floors.length];
    // For the 2nd target on traitor scripts, optionally bind to an NPC for real chase/interaction!
    const npc = (!isCoop && i === 1 && room.npcs.length > 0)
      ? room.npcs[0]
      : null;
    if (npc) {
      survivorTargets.push({
        id: `s_obj_${i}`,
        label: `與 ${npc.avatar}${npc.name} 互動`,
        floor: npc.floor,
        x: npc.x,
        y: npc.y,
        npcInstanceId: npc.instanceId,
        stat: cfg.survivorStat || 'knowledge',
        target: cfg.survivorRollTarget || 4,
        done: false,
        doneBy: null
      });
    } else {
      const tile = pickFloorTile(room, fl, usedSurv) || pickFloorTile(room, 'ground', usedSurv) || room.tiles[0];
      if (tile) {
        usedSurv.add(`${tile.floor}:${tile.x},${tile.y}`);
        survivorTargets.push({
          id: `s_obj_${i}`,
          label: `${tile.icon} ${tile.name}`,
          floor: tile.floor,
          x: tile.x,
          y: tile.y,
          npcInstanceId: null,
          stat: cfg.survivorStat || 'knowledge',
          target: cfg.survivorRollTarget || 4,
          done: false,
          doneBy: null
        });
      }
    }
  }

  const traitorTargets = [];
  if (!isCoop) {
    const traiFloors = ['upper', 'basement', 'ground'];
    for (let i = 0; i < 3; i++) {
      const fl = traiFloors[i % traiFloors.length];
      const tile = pickFloorTile(room, fl, usedTrai) || pickFloorTile(room, 'ground', usedTrai) || room.tiles[0];
      if (tile) {
        usedTrai.add(`${tile.floor}:${tile.x},${tile.y}`);
        traitorTargets.push({
          id: `t_obj_${i}`,
          label: `${tile.icon} ${tile.name}`,
          floor: tile.floor,
          x: tile.x,
          y: tile.y,
          npcInstanceId: null,
          stat: cfg.traitorStat || 'might',
          target: cfg.traitorRollTarget || 4,
          done: false,
          doneBy: null
        });
      }
    }
  }

  return { survivorTargets, traitorTargets, statLabels };
}

function getActiveTargetsForPlayer(room, player) {
  const h = room.haunt;
  if (!h) return [];
  const isTraitor = !h.coop && h.traitorPlayerId === player.playerId;
  return isTraitor ? (h.traitorTargets || []) : (h.survivorTargets || []);
}

function getLiveTargetPos(room, t) {
  if (t.npcInstanceId) {
    const npc = room.npcs.find((n) => n.instanceId === t.npcInstanceId);
    if (npc) return { floor: npc.floor, x: npc.x, y: npc.y };
  }
  return { floor: t.floor, x: t.x, y: t.y };
}

function findMatchingTargetAtPlayer(room, player) {
  const targets = getActiveTargetsForPlayer(room, player);
  return targets.find((t) => {
    if (t.done) return false;
    const pos = getLiveTargetPos(room, t);
    return pos.floor === player.floor && pos.x === player.x && pos.y === player.y;
  }) || null;
}

function executeHauntObjective(room, player) {
  if (room.phase !== 'haunt' || !room.haunt) return { ok: false, error: '目前不是作祟階段。' };
  const h = room.haunt;
  const cfg = h.objectiveConfig || {};
  const isTraitor = !h.coop && h.traitorPlayerId === player.playerId;

  if (player.lastHauntActionRound === room.round) {
    return { ok: false, error: '你這一輪已經執行過劇本互動了，請等下一輪！' };
  }

  const targetObj = findMatchingTargetAtPlayer(room, player);
  if (!targetObj) {
    const remaining = getActiveTargetsForPlayer(room, player).filter((t) => !t.done);
    const floorNames = { upper: '二樓', ground: '一樓', basement: '地下室' };
    const hint = remaining.map((t) => {
      const pos = getLiveTargetPos(room, t);
      return `${t.label}（${floorNames[pos.floor] || pos.floor} ${pos.x},${pos.y}）`;
    }).join('、');
    return { ok: false, error: `必須先移動到目標位置才能互動！未完成目標：${hint || '無'}` };
  }

  player.lastHauntActionRound = room.round;

  const stat = targetObj.stat || (isTraitor ? (cfg.traitorStat || 'might') : (cfg.survivorStat || 'knowledge'));
  const targetNum = Number(targetObj.target) || 4;
  const statLabels = { speed: '速度', might: '力量', sanity: '理智', knowledge: '知識' };
  const ch = CHARACTERS.find((c) => c.id === player.characterId);
  const st = getCharStats(ch, player.variant);
  const baseDice = st ? st[stat].track[player.statsIndex[stat] ?? 3] : 3;
  const bonusDice = isTraitor ? (Number(cfg.traitorDiceBonus) || 0) : 0;
  const dieCount = Math.max(1, Math.min(8, baseDice + bonusDice));
  const roll = rollBetrayalDice(dieCount);
  const passed = roll.total >= targetNum;

  room.lastDice = {
    playerName: player.name,
    reason: `【${targetObj.label}】${statLabels[stat]}互動（${baseDice}${bonusDice > 0 ? `+${bonusDice}` : ''}＝${dieCount} 顆，需 ≥ ${targetNum}）`,
    ...roll,
    time: Date.now()
  };

  if (passed) {
    targetObj.done = true;
    targetObj.doneBy = player.name;
    if (isTraitor) h.traitorProgress = h.traitorTargets.filter((t) => t.done).length;
    else h.survivorProgress = h.survivorTargets.filter((t) => t.done).length;
    addLog(room, `✅「${player.name}」在【${targetObj.label}】擲出 ${roll.total}（需 ≥ ${targetNum}）完成目標互動！`, 'haunt');
  } else {
    addLog(room, `❌「${player.name}」在【${targetObj.label}】擲出 ${roll.total}（需 ≥ ${targetNum}）未成功，下一輪可再試！`, 'dice');
  }

  if (!h.coop && h.traitorProgress >= h.traitorGoal) {
    room.phase = 'ended';
    h.winner = 'traitor';
    h.winReason = `叛徒「${h.traitorPlayerName || player.name}」完成了全部 ${h.traitorGoal} 處作祟目標！`;
    addLog(room, `🏁 遊戲結束！${h.winReason}`, 'haunt');
  } else if (h.survivorProgress >= h.survivorGoal) {
    room.phase = 'ended';
    h.winner = 'survivors';
    h.winReason = h.coop
      ? `全隊在限時內完成了全部 ${h.survivorGoal} 處協力目標，成功化解危機！`
      : `生存者陣營率先完成了全部 ${h.survivorGoal} 處解除目標，成功獲勝！`;
    addLog(room, `🏆 遊戲結束！${h.winReason}`, 'haunt');
  }

  return { ok: true, passed, total: roll.total, target: targetNum, targetLabel: targetObj.label };
}

function triggerHaunt(room, triggeringPlayer, forcedHauntId = null, triggerMeta = null) {
  if (room.phase === 'haunt' || room.phase === 'ended') return;
  const resolvedId = forcedHauntId || resolveHauntId(triggerMeta && triggerMeta.roomId, triggerMeta && triggerMeta.omenCardId);
  const hauntDef =
    HAUNTS.find((h) => h.id === resolvedId) ||
    HAUNTS[Math.floor(Math.random() * HAUNTS.length)];

  const isCoop = Boolean(hauntDef.coop);
  const cfg = hauntDef.objectiveConfig || {
    coop: isCoop,
    survivorStat: 'knowledge',
    survivorRollTarget: 4,
    survivorGoal: 3,
    survivorActionLabel: '推進解除檢定',
    traitorStat: 'might',
    traitorRollTarget: 4,
    traitorGoal: 3,
    traitorActionLabel: '推進作祟檢定',
    roundLimit: isCoop ? 6 : null
  };

  room.phase = 'haunt';
  room.players.forEach((pl) => { pl.lastHauntActionRound = null; });
  room.haunt = {
    eventUid: `haunt_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    id: hauntDef.id,
    title: hauntDef.title,
    triggerText: hauntDef.triggerText,
    coop: isCoop,
    traitorPlayerId: isCoop ? null : triggeringPlayer.playerId,
    traitorPlayerName: isCoop ? null : triggeringPlayer.name,
    triggeredByPlayerName: triggeringPlayer.name,
    triggeredByRoomName: (triggerMeta && triggerMeta.roomName) || '未知房間',
    triggeredByOmenName: (triggerMeta && triggerMeta.omenCardName) || '手動測試觸發',
    objectiveConfig: cfg,
    survivorProgress: 0,
    survivorGoal: cfg.survivorGoal || 3,
    traitorProgress: 0,
    traitorGoal: cfg.traitorGoal || 3,
    startRound: room.round,
    roundLimit: cfg.roundLimit || null,
    deadlineRound: cfg.roundLimit ? room.round + cfg.roundLimit : null,
    winner: null,
    winReason: '',
    startedAt: Date.now()
  };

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

  const { survivorTargets, traitorTargets } = buildHauntTargets(room, hauntDef, triggeringPlayer, cfg);
  room.haunt.survivorTargets = survivorTargets;
  room.haunt.survivorGoal = survivorTargets.length || 3;
  room.haunt.traitorTargets = traitorTargets;
  room.haunt.traitorGoal = traitorTargets.length || (isCoop ? 0 : 3);

  addLog(room, `🚨 作祟觸發！《${hauntDef.title}》開始了！`, 'haunt');
  addLog(room, `📍 請前往地圖上的發光目標格進行互動！`, 'system');
  addLog(room, hauntDef.triggerText, 'haunt');
  addLog(room, isCoop ? `🤝 本劇本為【無叛徒合作危機】！所有玩家請一同合作完成目標！` : `秘密手冊已分別私訊給「叛徒」與「生存者」，請點開「秘密手冊」分頁查看！`, 'system');
  if (room.npcs.length > 0) addLog(room, `次要人物登場：${room.npcs.map((n) => `${n.avatar}${n.name}`).join('、')}`, 'npc');
}

function drawCard(room, type) {
  const deck = room.decks[type];
  if (!deck) return null;
  if (deck.length === 0) room.decks[type] = shuffle(CARDS[type]);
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

function adjustPlayerStat(room, player, stat, delta, reasonText) {
  const next = Math.max(0, Math.min(7, (player.statsIndex[stat] ?? 3) + delta));
  player.statsIndex[stat] = next;
  const labels = { speed: '速度', might: '力量', sanity: '理智', knowledge: '知識' };
  const ch = CHARACTERS.find((c) => c.id === player.characterId);
  const st = getCharStats(ch, player.variant);
  const val = st ? st[stat].track[next] : next;
  addLog(room, `${reasonText ? reasonText + '：' : ''}「${player.name}」的${labels[stat]}變為 ${val}。`, 'stat');
}

function performCardDraw(room, player, type) {
  if (!['event', 'item', 'omen'].includes(type)) return null;
  const card = drawCard(room, type);
  if (!card) return null;
  const typeNames = { event: '事件', item: '道具', omen: '預兆' };

  const statLabels = { speed: '速度', might: '力量', sanity: '理智', knowledge: '知識' };
  const appliedEffects = [];
  if (Array.isArray(card.autoEffect)) {
    for (const eff of card.autoEffect) {
      if (eff && eff.stat && ['speed', 'might', 'sanity', 'knowledge'].includes(eff.stat) && Number(eff.delta)) {
        const d = Math.max(-2, Math.min(2, Number(eff.delta)));
        adjustPlayerStat(room, player, eff.stat, d, `【${card.name}】自動套用`);
        appliedEffects.push(`${statLabels[eff.stat]} ${d > 0 ? '+' : ''}${d}`);
      } else if (eff && eff.hideStats) {
        player.hideStats = true;
        player.hideStatsLabel = String(eff.label || '隱藏能力');
        appliedEffects.push(`對他人隱藏能力（${player.hideStatsLabel}）`);
        addLog(room, `🕶️ 「${player.name}」觸發隱藏機制：${player.hideStatsLabel}，其他玩家暫時看不到能力數值！`, 'system');
      }
    }
  }

  let rollResult = null;
  if (card.autoRoll && card.autoRoll.stat && ['speed', 'might', 'sanity', 'knowledge'].includes(card.autoRoll.stat)) {
    const ar = card.autoRoll;
    const ch = CHARACTERS.find((c) => c.id === player.characterId);
    const st = getCharStats(ch, player.variant);
    const dieCount = Math.max(1, Math.min(8, st ? st[ar.stat].track[player.statsIndex[ar.stat] ?? 3] : 3));
    const target = Number(ar.target) || 3;
    const roll = rollBetrayalDice(dieCount);
    const passed = roll.total >= target;
    const message = passed ? (ar.passText || '檢定通過！') : (ar.failText || '檢定失敗！');

    room.lastDice = {
      playerName: player.name,
      reason: `【${card.name}】${statLabels[ar.stat]}檢定（需 ≥ ${target}）`,
      ...roll,
      time: Date.now()
    };
    addLog(
      room,
      `🎲（自動檢定）「${player.name}」進行【${card.name}】${statLabels[ar.stat]}檢定（${dieCount} 顆，需 ≥ ${target}）：[${roll.results.join(', ')}] ＝ ${roll.total} → ${passed ? '成功' : '失敗'}！${message}`,
      'dice'
    );

    const outcomeEffects = passed ? ar.onPass : ar.onFail;
    if (Array.isArray(outcomeEffects)) {
      for (const eff of outcomeEffects) {
        if (eff && eff.stat && ['speed', 'might', 'sanity', 'knowledge'].includes(eff.stat) && Number(eff.delta)) {
          const d = Math.max(-2, Math.min(2, Number(eff.delta)));
          adjustPlayerStat(room, player, eff.stat, d, `【${card.name}】${passed ? '檢定成功' : '檢定失敗'}`);
          appliedEffects.push(`${statLabels[eff.stat]} ${d > 0 ? '+' : ''}${d}`);
        }
      }
    }

    rollResult = {
      stat: ar.stat,
      statLabel: statLabels[ar.stat],
      target,
      count: roll.count,
      results: roll.results,
      total: roll.total,
      passed,
      message
    };
  }

  const cardRecord = {
    uid: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    id: card.id,
    name: card.name,
    icon: card.icon,
    type,
    typeName: typeNames[type],
    text: card.text,
    effect: card.effect,
    appliedEffects,
    rollResult,
    playerName: player.name,
    time: Date.now()
  };

  room.lastCard = cardRecord;
  // 所有獲得的道具卡、預兆卡、事件卡都收進玩家物品欄供隨時點擊檢視效果！
  player.cards.push(cardRecord);

  addLog(room, `🃏（自動觸發）「${player.name}」抽到了${typeNames[type]}卡【${card.icon} ${card.name}】！`, type);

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
      const triggerTile = findTile(room, player.floor, player.x, player.y);
      triggerHaunt(room, player, null, {
        roomId: triggerTile ? triggerTile.id : null,
        roomName: triggerTile ? `${triggerTile.icon} ${triggerTile.name}` : `${player.floor}(${player.x},${player.y})`,
        omenCardId: card.id,
        omenCardName: `${card.icon} ${card.name}`
      });
    } else {
      addLog(room, `暫時平安無事…但氣氛越來越詭異了。`, 'info');
    }
  }
  return cardRecord;
}

function finalizeEnterTile(room, player, tile, isNew) {
  player.floor = tile.floor;
  player.x = tile.x;
  player.y = tile.y;
  player.movesLeft = Math.max(0, (player.movesLeft || 1) - 1);

  if (isNew && tile.id === 'r_elevator') {
    const base = findTile(room, 'basement', 0, 0);
    if (base) {
      base.connectsTo = { floor: tile.floor, x: tile.x, y: tile.y, label: '搭貨梯回樓上' };
    }
    addLog(room, `🎉 發現了【🛗 老舊貨梯】！現在可以雙向直達地下室倉儲口了！`, 'system');
  }
  if (isNew && tile.id === 'r_collapsed_floor') {
    addLog(room, `⚠️ 發現了【🕳️ 塌陷的木地板】！現在可以從這裡滑進地下室倉儲口！`, 'system');
  }

  const shouldTrigger = Boolean(tile.cardType && ['event', 'item', 'omen'].includes(tile.cardType) && !tile.triggered);
  if (shouldTrigger) {
    tile.triggered = true;
    player.movesLeft = 0;
    addLog(room, `「${player.name}」${isNew ? '開門進入' : '進入'}【${tile.icon} ${tile.name}】，自動觸發抽牌並停下腳步！`, 'move');
    performCardDraw(room, player, tile.cardType);
  } else if (isNew) {
    addLog(room, `「${player.name}」開門進入空房間【${tile.icon} ${tile.name}】（可繼續移動，剩餘 ${player.movesLeft} 步）。`, 'move');
  } else {
    addLog(room, `「${player.name}」經過【${tile.icon} ${tile.name}】（可繼續移動，剩餘 ${player.movesLeft} 步）。`, 'move');
  }
}

function getPublicStatValues(p) {
  const ch = CHARACTERS.find((c) => c.id === p.characterId);
  const st = getCharStats(ch, p.variant);
  if (!st) return { speed: 0, might: 0, sanity: 0, knowledge: 0 };
  return {
    speed: st.speed.track[p.statsIndex.speed ?? 3],
    might: st.might.track[p.statsIndex.might ?? 3],
    sanity: st.sanity.track[p.statsIndex.sanity ?? 3],
    knowledge: st.knowledge.track[p.statsIndex.knowledge ?? 3]
  };
}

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
      coop: Boolean(room.haunt.coop),
      isTraitor: room.haunt.coop ? false : isTraitor,
      guide: (room.haunt.coop || !isTraitor) ? hauntDef.survivorGuide : hauntDef.traitorGuide
    };
  }

  let pendingTileView = null;
  if (room.pendingTile) {
    const pt = room.pendingTile;
    pendingTileView = {
      playerId: pt.playerId,
      floor: pt.floor,
      x: pt.x,
      y: pt.y,
      requiredDoor: pt.requiredDoor,
      requiredDoorLabel: DIRS[pt.requiredDoor].label,
      rotation: pt.rotation,
      doors: rotateDoorsCW(pt.baseDoors, pt.rotation),
      canPlace: Boolean(rotateDoorsCW(pt.baseDoors, pt.rotation)[pt.requiredDoor]),
      name: pt.tile.name,
      icon: pt.tile.icon,
      image: pt.tile.image,
      cardType: pt.tile.cardType,
      description: pt.tile.description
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
    pendingTile: pendingTileView,
    players: room.players.map((p) => {
      const isMe = p.playerId === playerId;
      const statsHidden = Boolean(p.hideStats && !isMe);
      return {
        playerId: p.playerId,
        name: p.name,
        characterId: p.characterId,
        variant: p.variant || 'A',
        connected: p.connected,
        isBot: Boolean(p.isBot),
        floor: p.floor,
        x: p.x,
        y: p.y,
        statsIndex: statsHidden ? null : p.statsIndex,
        statValues: statsHidden ? null : getPublicStatValues(p),
        statsHidden,
        isHiddenFromOthers: Boolean(p.hideStats),
        hideStatsLabel: isMe ? (p.hideStatsLabel || '') : '',
        cards: p.cards,
        cardCount: p.cards.length,
        movesLeft: p.movesLeft,
        activeTargetLabel: (isMe && room.phase === 'haunt') ? ((findMatchingTargetAtPlayer(room, p) || {}).label || null) : null,
        usedSpecials: p.usedSpecials || [],
        alive: p.alive,
        isTraitor: isHaunt && room.haunt ? room.haunt.traitorPlayerId === p.playerId : false
      };
    }),
    tiles: room.tiles,
    npcs: room.npcs,
    lastDice: room.lastDice,
    lastCard: room.lastCard,
    hauntSummary: room.haunt ? {
      eventUid: room.haunt.eventUid,
      id: room.haunt.id,
      title: room.haunt.title,
      triggerText: room.haunt.triggerText,
      coop: Boolean(room.haunt.coop),
      traitorPlayerId: room.haunt.traitorPlayerId,
      traitorPlayerName: room.haunt.traitorPlayerName,
      triggeredByPlayerName: room.haunt.triggeredByPlayerName,
      triggeredByRoomName: room.haunt.triggeredByRoomName,
      triggeredByOmenName: room.haunt.triggeredByOmenName,
      objectiveConfig: room.haunt.objectiveConfig,
      survivorProgress: room.haunt.survivorProgress,
      survivorGoal: room.haunt.survivorGoal,
      traitorProgress: room.haunt.traitorProgress,
      traitorGoal: room.haunt.traitorGoal,
      startRound: room.haunt.startRound,
      roundLimit: room.haunt.roundLimit,
      deadlineRound: room.haunt.deadlineRound,
      winner: room.haunt.winner,
      winReason: room.haunt.winReason,
      survivorTargets: (room.haunt.survivorTargets || []).map((t) => ({ ...t, ...getLiveTargetPos(room, t) })),
      traitorTargets: (room.haunt.traitorTargets || []).map((t) => ({ ...t, ...getLiveTargetPos(room, t) }))
    } : null,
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
    if (p.socketId) io.to(p.socketId).emit('room:state', buildStateForPlayer(room, p.playerId));
  }
}


const BOT_NAMES = ['蒸氣小幫手', '發條代打員', '黃銅AI', '齒輪路人', '自動米寶'];

function pickBotCharacter(room) {
  return CHARACTERS.find((c) => !room.players.some((p) => p.characterId === c.id)) || CHARACTERS[0];
}

function advanceTurn(room) {
  if (room.pendingTile || room.turnOrder.length === 0) return;
  room.turnIndex = (room.turnIndex + 1) % room.turnOrder.length;
  if (room.turnIndex === 0) room.round += 1;
  if (
    room.phase === 'haunt' &&
    room.haunt &&
    room.haunt.deadlineRound &&
    room.round > room.haunt.deadlineRound
  ) {
    room.phase = 'ended';
    if (room.haunt.coop) {
      room.haunt.winner = 'crisis';
      room.haunt.winReason = `超過 ${room.haunt.roundLimit} 輪限制仍未完成解除（進度 ${room.haunt.survivorProgress}/${room.haunt.survivorGoal}），全員合作失敗！`;
    } else {
      room.haunt.winner = 'traitor';
      room.haunt.winReason = `生存者未能在 ${room.haunt.roundLimit} 輪內解除作祟（進度 ${room.haunt.survivorProgress}/${room.haunt.survivorGoal}），叛徒「${room.haunt.traitorPlayerName || '叛徒'}」拖延成功獲勝！`;
    }
    addLog(room, `💥 遊戲結束！${room.haunt.winReason}`, 'haunt');
    broadcastRoom(room);
    return;
  }
  const nextPlayer = room.players.find((p) => p.playerId === room.turnOrder[room.turnIndex]);
  if (nextPlayer) nextPlayer.movesLeft = null;
  addLog(room, `⏭ 進入第 ${room.round} 輪，輪到「${nextPlayer ? nextPlayer.name : '下一位'}」行動（請先擲移動骰）。`, 'turn');
  broadcastRoom(room);
  scheduleBotTurn(room);
}

function scheduleBotTurn(room) {
  if (room.phase !== 'explore' && room.phase !== 'haunt') return;
  if (room.botTimer) {
    clearTimeout(room.botTimer);
    room.botTimer = null;
  }
  const active = room.players.find((p) => p.playerId === room.turnOrder[room.turnIndex]);
  if (!active || !active.isBot) return;

  room.botTimer = setTimeout(() => {
    room.botTimer = null;
    if (room.phase !== 'explore' && room.phase !== 'haunt') return;
    const p = room.players.find((x) => x.playerId === room.turnOrder[room.turnIndex]);
    if (!p || !p.isBot) return;

    // 0. 作祟階段：若站在未完成的劇本目標格上且本輪尚未互動，立刻執行目標互動！
    if (room.phase === 'haunt' && room.haunt && p.lastHauntActionRound !== room.round) {
      const hitTarget = findMatchingTargetAtPlayer(room, p);
      if (hitTarget) {
        executeHauntObjective(room, p);
        broadcastRoom(room);
        if (room.phase === 'haunt') scheduleBotTurn(room);
        return;
      }
    }

    // 1. 尚未擲移動骰
    if (p.movesLeft === null) {
      const ch = CHARACTERS.find((c) => c.id === p.characterId);
      const st = getCharStats(ch, p.variant);
      const speedVal = st ? st.speed.track[p.statsIndex.speed ?? 3] : 3;
      const res = rollBetrayalDice(Math.max(1, speedVal));
      p.movesLeft = Math.max(1, res.total);
      room.lastDice = { playerName: p.name, reason: `移動骰（電腦速度 ${speedVal} 顆 → ${p.movesLeft} 步）`, ...res, time: Date.now() };
      addLog(room, `🤖「${p.name}」擲移動骰 ＝ ${res.total} → 可移動 ${p.movesLeft} 步！`, 'dice');
      broadcastRoom(room);
      scheduleBotTurn(room);
      return;
    }

    // 2. 步數已用完 → 結束回合
    if (p.movesLeft <= 0) {
      advanceTurn(room);
      return;
    }

    // 3. 嘗試移動 1 步（智慧 BFS：優先開新房間；樓層抽完或適當時機主動搭樓梯／貨梯／破洞換樓層）
    const cur = findTile(room, p.floor, p.x, p.y);
    if (!cur) {
      p.movesLeft = 0;
      advanceTurn(room);
      return;
    }

    const remainingOnFloor = (fl) => room.roomDeck.filter((r) => r.floors.includes(fl)).length;
    const curFloorRemain = remainingOnFloor(p.floor);
    const otherFloorsWithRooms = ['upper', 'ground', 'basement'].filter(
      (fl) => fl !== p.floor && remainingOnFloor(fl) > 0
    );

    const openDirs = Object.keys(DIRS).filter((d) => cur.doors && cur.doors[d]);
    const validExistingDirs = openDirs.filter((d) => {
      const nx = p.x + DIRS[d].dx;
      const ny = p.y + DIRS[d].dy;
      const ex = findTile(room, p.floor, nx, ny);
      return ex && ex.doors && ex.doors[DIRS[d].opp];
    });
    const unexploredDirs = curFloorRemain > 0
      ? openDirs.filter((d) => {
          const nx = p.x + DIRS[d].dx;
          const ny = p.y + DIRS[d].dy;
          return nx >= -3 && nx <= 3 && ny >= -3 && ny <= 3 && !findTile(room, p.floor, nx, ny);
        })
      : [];

    // BFS：尋找通往指定目標格子的第一步方向
    function bfsFirstDir(predicate) {
      const visited = new Set([`${cur.x},${cur.y}`]);
      const queue = [{ tile: cur, firstDir: null }];
      while (queue.length > 0) {
        const { tile, firstDir } = queue.shift();
        if (firstDir !== null && predicate(tile)) return firstDir;
        for (const d of Object.keys(DIRS)) {
          if (!tile.doors || !tile.doors[d]) continue;
          const nx = tile.x + DIRS[d].dx;
          const ny = tile.y + DIRS[d].dy;
          const key = `${nx},${ny}`;
          if (visited.has(key)) continue;
          const next = findTile(room, p.floor, nx, ny);
          if (!next || !next.doors || !next.doors[DIRS[d].opp]) continue;
          visited.add(key);
          queue.push({ tile: next, firstDir: firstDir || d });
        }
      }
      return null;
    }

    const useConnectorNow = () => {
      const dst = cur.connectsTo;
      if (!dst) return false;
      p.floor = dst.floor;
      p.x = dst.x;
      p.y = dst.y;
      p.movesLeft -= 1;
      const dstTile = findTile(room, dst.floor, dst.x, dst.y);
      addLog(room, `🤖「${p.name}」透過【${cur.icon} ${cur.name}】前往【${dstTile ? dstTile.icon + ' ' + dstTile.name : dst.floor}】。`, 'move');
      broadcastRoom(room);
      scheduleBotTurn(room);
      return true;
    };

    // 若站在樓梯／貨梯／破洞，且探索階段本層已無未開房間（或有 35% 機率想換樓層探索）
    if (room.phase === 'explore' && cur.connectsTo) {
      const dstRemain = remainingOnFloor(cur.connectsTo.floor);
      if ((curFloorRemain === 0 && dstRemain > 0) || (dstRemain > 0 && Math.random() < 0.35)) {
        if (useConnectorNow()) return;
      }
    }

    let chosen = null;

    // (0) 作祟階段優先：主動 BFS 走向未完成的劇本目標（若在別層樓，走向通往該層的樓梯／貨梯／破洞！）
    if (room.phase === 'haunt' && room.haunt) {
      const uncompleted = getActiveTargetsForPlayer(room, p)
        .filter((t) => !t.done)
        .map((t) => getLiveTargetPos(room, t));
      const sameFloorTargets = uncompleted.filter((pos) => pos.floor === p.floor);
      if (sameFloorTargets.length > 0) {
        chosen = bfsFirstDir((t) => sameFloorTargets.some((pos) => pos.x === t.x && pos.y === t.y));
      } else if (uncompleted.length > 0) {
        const wantFloors = new Set(uncompleted.map((pos) => pos.floor));
        if (cur.connectsTo && wantFloors.has(cur.connectsTo.floor)) {
          if (useConnectorNow()) return;
        }
        chosen = bfsFirstDir((t) => Boolean(t.connectsTo && wantFloors.has(t.connectsTo.floor)));
        if (!chosen && cur.connectsTo && useConnectorNow()) return;
      }
    }

    // (a) 若目前樓層已探索完畢，主動 BFS 走向能通往其他樓層的樓梯／貨梯／破洞
    if (curFloorRemain === 0 && otherFloorsWithRooms.length > 0) {
      chosen = bfsFirstDir((t) => Boolean(t.connectsTo && otherFloorsWithRooms.includes(t.connectsTo.floor)));
      if (!chosen) chosen = bfsFirstDir((t) => Boolean(t.connectsTo));
    }

    // (b) 否則有 25% 機率主動前往樓層通道分散探索不同樓層
    if (!chosen && otherFloorsWithRooms.length > 0 && Math.random() < 0.25) {
      chosen = bfsFirstDir((t) => Boolean(t.connectsTo && otherFloorsWithRooms.includes(t.connectsTo.floor)));
    }

    // (c) 優先開眼前的未探索門
    if (!chosen && unexploredDirs.length > 0) {
      chosen = unexploredDirs[Math.floor(Math.random() * unexploredDirs.length)];
    }

    // (d) 走到目前樓層最近有未探索門的房間
    if (!chosen && curFloorRemain > 0) {
      chosen = bfsFirstDir((t) => {
        const dirs = Object.keys(DIRS).filter((d) => t.doors && t.doors[d]);
        return dirs.some((d) => {
          const nx = t.x + DIRS[d].dx;
          const ny = t.y + DIRS[d].dy;
          return nx >= -3 && nx <= 3 && ny >= -3 && ny <= 3 && !findTile(room, p.floor, nx, ny);
        });
      });
    }

    // (e) 如果這層真的沒路了，就往任意其他樓層通道走或直接用當前通道
    if (!chosen && cur.connectsTo && useConnectorNow()) return;
    if (!chosen && validExistingDirs.length > 0) {
      chosen = validExistingDirs[Math.floor(Math.random() * validExistingDirs.length)];
    }

    if (!chosen) {
      p.movesLeft = 0;
      advanceTurn(room);
      return;
    }

    const nx = p.x + DIRS[chosen].dx;
    const ny = p.y + DIRS[chosen].dy;
    const existing = findTile(room, p.floor, nx, ny);
    if (existing) {
      finalizeEnterTile(room, p, existing, false);
    } else {
      const deckIdx = pickWeightedRoomIndex(room.roomDeck, p.floor);
      if (deckIdx === -1) {
        // 本樓層房間已全部抽完，不再生產空白「閒置桌區」
        addLog(room, `🤖「${p.name}」發現本樓層房間已全部探索完畢，準備改走樓梯／貨梯前往其他樓層。`, 'info');
        if (cur.connectsTo) {
          useConnectorNow();
          return;
        }
        p.movesLeft = 0;
        advanceTurn(room);
        return;
      }
      const drawn = room.roomDeck.splice(deckIdx, 1)[0];
      const baseDoors = drawn.doors ? { ...drawn.doors } : { N: true, E: true, S: true, W: true };
      const req = DIRS[chosen].opp;
      let rot = 0;
      let matched = false;
      for (let r = 0; r < 4; r++) {
        if (rotateDoorsCW(baseDoors, r)[req]) { rot = r; matched = true; break; }
      }
      if (!matched) baseDoors[req] = true;
      const newTile = {
        ...drawn,
        floor: p.floor,
        x: nx,
        y: ny,
        doors: rotateDoorsCW(baseDoors, rot),
        triggered: drawn.cardType === null
      };
      room.tiles.push(newTile);
      finalizeEnterTile(room, p, newTile, true);
    }
    broadcastRoom(room);
    scheduleBotTurn(room);
  }, 650);
}

function findPlayerContext(socketId) {
  for (const room of rooms.values()) {
    const player = room.players.find((p) => p.socketId === socketId);
    if (player) return { room, player };
  }
  return null;
}

io.on('connection', (socket) => {
  socket.on('room:create', ({ playerId, name }, cb) => {
    const safeName = String(name || '').trim().slice(0, 20) || '房主';
    const room = createInitialRoom(String(playerId || socket.id), safeName, socket.id);
    socket.join(room.code);
    if (cb) cb({ ok: true, code: room.code });
    broadcastRoom(room);
  });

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
        hideStats: false,
        hideStatsLabel: '',
        alive: true
      };
      room.players.push(player);
      addLog(room, `「${safeName}」加入了房間！`, 'system');
    }
    socket.join(room.code);
    if (cb) cb({ ok: true, code: room.code });
    broadcastRoom(room);
  });

  socket.on('lobby:selectCharacter', ({ characterId, variant }) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx || ctx.room.phase !== 'lobby') return;
    const { room, player } = ctx;
    if (!CHARACTERS.some((c) => c.id === characterId)) return;
    if (room.players.some((p) => p.playerId !== player.playerId && p.characterId === characterId)) return;
    const chosenVariant = variant === 'B' ? 'B' : 'A';
    player.characterId = characterId;
    player.variant = chosenVariant;
    const ch = CHARACTERS.find((c) => c.id === characterId);
    addLog(room, `「${player.name}」選擇了 ${ch.avatar} ${ch.name}（${chosenVariant} 面）。`, 'info');
    broadcastRoom(room);
  });


  socket.on('lobby:addBot', (_, cb) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx || ctx.room.phase !== 'lobby') return;
    const { room, player } = ctx;
    if (player.playerId !== room.hostPlayerId) {
      if (cb) cb({ ok: false, error: '只有房主可以新增電腦玩家。' });
      return;
    }
    if (room.players.length >= 6) {
      if (cb) cb({ ok: false, error: '房間已滿（最多 6 人）。' });
      return;
    }
    const ch = pickBotCharacter(room);
    const botCount = room.players.filter((p) => p.isBot).length;
    const botName = `${BOT_NAMES[botCount % BOT_NAMES.length]} #${botCount + 1}`;
    const variant = Math.random() < 0.5 ? 'A' : 'B';
    room.players.push({
      playerId: `bot_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      socketId: null,
      isBot: true,
      name: botName,
      characterId: ch.id,
      variant,
      connected: true,
      floor: 'ground',
      x: 0,
      y: 0,
      statsIndex: { speed: 3, might: 3, sanity: 3, knowledge: 3 },
      cards: [],
      movesLeft: null,
      usedSpecials: [],
      hideStats: false,
      hideStatsLabel: '',
      alive: true
    });
    addLog(room, `🤖 房主加入了電腦玩家「${botName}」（${ch.name} · ${variant} 面）。`, 'system');
    if (cb) cb({ ok: true });
    broadcastRoom(room);
  });

  socket.on('lobby:removeBot', (_, cb) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx || ctx.room.phase !== 'lobby') return;
    const { room, player } = ctx;
    if (player.playerId !== room.hostPlayerId) return;
    for (let i = room.players.length - 1; i >= 0; i--) {
      if (room.players[i].isBot) {
        const [removed] = room.players.splice(i, 1);
        addLog(room, `移除了電腦玩家「${removed.name}」。`, 'system');
        break;
      }
    }
    if (cb) cb({ ok: true });
    broadcastRoom(room);
  });

  socket.on('game:start', (_, cb) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx) return;
    const { room, player } = ctx;
    if (player.playerId !== room.hostPlayerId) {
      if (cb) cb({ ok: false, error: '只有房主可以開始遊戲。' });
      return;
    }
    for (const p of room.players) {
      if (!p.characterId) {
        const free = CHARACTERS.find((c) => !room.players.some((x) => x.characterId === c.id));
        p.characterId = free ? free.id : CHARACTERS[0].id;
      }
    }
    initGameState(room);
    if (cb) cb({ ok: true });
    broadcastRoom(room);
    scheduleBotTurn(room);
  });

  socket.on('game:rollMove', (_, cb) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx || (ctx.room.phase !== 'explore' && ctx.room.phase !== 'haunt')) return;
    const { room, player } = ctx;
    if (room.pendingTile) {
      if (cb) cb({ ok: false, error: '請先完成新房間的旋轉對接！' });
      return;
    }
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
    room.lastDice = { playerName: player.name, reason: `移動骰（速度 ${speedVal} 顆 → ${steps} 步）`, ...res, time: Date.now() };
    addLog(room, `🥾「${player.name}」擲移動骰 [${res.results.join(', ')}] ＝ ${res.total} → 可移動 ${steps} 步！`, 'dice');
    if (cb) cb({ ok: true, steps });
    broadcastRoom(room);
  });

  socket.on('game:move', ({ dx, dy, useConnector }, cb) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx || (ctx.room.phase !== 'explore' && ctx.room.phase !== 'haunt')) return;
    const { room, player } = ctx;

    if (room.pendingTile) {
      if (cb) cb({ ok: false, error: '請先旋轉並放置剛剛打開的新房間！' });
      return;
    }
    if (player.movesLeft === null || player.movesLeft <= 0) {
      if (cb) cb({ ok: false, error: player.movesLeft === null ? '請先點「擲移動骰」決定本回合步數！' : '本回合移動步數已用完，請結束回合。' });
      return;
    }

    const curTile = findTile(room, player.floor, player.x, player.y);
    if (!curTile) return;

    // 樓梯 / 貨梯 / 破洞通道
    if (useConnector) {
      if (!curTile.connectsTo) {
        if (cb) cb({ ok: false, error: '這間房間沒有通往其他樓層的通道。' });
        return;
      }
      const dst = curTile.connectsTo;
      player.floor = dst.floor;
      player.x = dst.x;
      player.y = dst.y;
      player.movesLeft -= 1;
      const dstTile = findTile(room, dst.floor, dst.x, dst.y);
      addLog(room, `「${player.name}」透過【${curTile.icon} ${curTile.name}】前往【${dstTile ? dstTile.icon + ' ' + dstTile.name : dst.floor}】（剩餘 ${player.movesLeft} 步）。`, 'move');
      if (cb) cb({ ok: true, floor: dst.floor });
      broadcastRoom(room);
      return;
    }

    const dir = dirFromDelta(Number(dx), Number(dy));
    if (!dir) return;

    // ★ 4 面牆 / 門檢查：目前房間該方向必須有門！
    if (!curTile.doors || !curTile.doors[dir]) {
      if (cb) cb({ ok: false, error: `那面是牆壁，沒有門可以往${DIRS[dir].label}走！` });
      return;
    }

    const nx = player.x + DIRS[dir].dx;
    const ny = player.y + DIRS[dir].dy;
    if (nx < -3 || nx > 3 || ny < -3 || ny > 3) {
      if (cb) cb({ ok: false, error: '已達樓層邊界，無法再往外擴張。' });
      return;
    }

    const existing = findTile(room, player.floor, nx, ny);
    const requiredDoor = DIRS[dir].opp;

    if (existing) {
      // ★ 目標房間已有板塊時，也必須雙方有門對接才能通行！
      if (!existing.doors || !existing.doors[requiredDoor]) {
        if (cb) cb({ ok: false, error: `對面房間【${existing.name}】的這面是實牆，沒有門可以互通！` });
        return;
      }
      finalizeEnterTile(room, player, existing, false);
      if (cb) cb({ ok: true });
      broadcastRoom(room);
      return;
    }

    // 開啟新房間 → 進入「旋轉對接」狀態，由玩家自行選擇怎麼旋轉！
    const deckIdx = pickWeightedRoomIndex(room.roomDeck, player.floor);
    if (deckIdx === -1) {
      if (cb) cb({ ok: false, error: '這層樓的房間已經全部探索完畢！請透過樓梯、貨梯或破洞前往其他樓層。' });
      return;
    }
    const drawn = room.roomDeck.splice(deckIdx, 1)[0];

    const baseDoors = drawn.doors ? { ...drawn.doors } : { N: true, E: true, S: true, W: true };
    // 自動轉到第一個能對接的合法角度作為預設預覽（玩家仍可自由旋轉到喜歡的角度！）
    let initRot = -1;
    for (let r = 0; r < 4; r++) {
      if (rotateDoorsCW(baseDoors, r)[requiredDoor]) {
        initRot = r;
        break;
      }
    }
    if (initRot === -1) {
      baseDoors[requiredDoor] = true;
      initRot = 0;
      addLog(room, `🔧 系統自動為【${drawn.name}】打通「${DIRS[requiredDoor].label}」維修暗門，避免卡死。`, 'system');
    }

    room.pendingTile = {
      playerId: player.playerId,
      floor: player.floor,
      x: nx,
      y: ny,
      requiredDoor,
      baseDoors,
      rotation: initRot,
      tile: drawn
    };
    addLog(room, `「${player.name}」打開門發現了新房間【${drawn.icon} ${drawn.name}】，正在旋轉調整門的位置…`, 'move');
    if (cb) cb({ ok: true, pending: true });
    broadcastRoom(room);
  });

  // 旋轉待放置房間
  socket.on('game:rotatePendingTile', (_, cb) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx || !ctx.room.pendingTile) return;
    const { room, player } = ctx;
    if (room.pendingTile.playerId !== player.playerId && player.playerId !== room.hostPlayerId) return;
    room.pendingTile.rotation = (room.pendingTile.rotation + 1) % 4;
    if (cb) cb({ ok: true });
    broadcastRoom(room);
  });

  // 確認放置新房間（後端嚴格檢查門是否有對接！）
  socket.on('game:confirmPendingTile', (_, cb) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx || !ctx.room.pendingTile) return;
    const { room, player } = ctx;
    const pt = room.pendingTile;
    if (pt.playerId !== player.playerId && player.playerId !== room.hostPlayerId) return;

    const finalDoors = rotateDoorsCW(pt.baseDoors, pt.rotation);
    if (!finalDoors[pt.requiredDoor]) {
      if (cb) cb({ ok: false, error: `這間房間必須有一道門朝向「${DIRS[pt.requiredDoor].label}」才能跟原本的門對接！` });
      return;
    }

    const d = pt.tile;
    const newTile = {
      id: d.id,
      doors: finalDoors,
      image: d.image || null,
      name: d.name,
      floor: pt.floor,
      x: pt.x,
      y: pt.y,
      icon: d.icon,
      cardType: d.cardType,
      triggered: d.cardType === null,
      description: d.description,
      isStairs: Boolean(d.isStairs),
      special: d.special || null,
      connectsTo: d.connectsTo ? { ...d.connectsTo } : null
    };
    room.tiles.push(newTile);
    room.pendingTile = null;

    finalizeEnterTile(room, player, newTile, true);
    if (cb) cb({ ok: true });
    broadcastRoom(room);
  });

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
      performCardDraw(room, player, 'item');
    } else if (sp.id === 'slap_fuse_box') {
      const roll = rollBetrayalDice(3);
      room.lastDice = { playerName: player.name, reason: '拍總電箱（知識 3 顆，需 ≥ 3）', ...roll, time: Date.now() };
      if (roll.total >= 3) adjustPlayerStat(room, player, 'speed', 1, `⚡ 電箱亮了！（擲出 ${roll.total}）`);
      else adjustPlayerStat(room, player, 'sanity', -1, `⚡ 被小電了一下！（擲出 ${roll.total}）`);
    } else if (sp.id === 'peek_deck') {
      const next = room.roomDeck[0];
      addLog(room, next ? `🕵️「${player.name}」偷看了庫存清單，下一間未探索房間是【${next.icon} ${next.name}】！` : `🕵️ 庫存清單已經空了！`, 'info');
    }
    if (cb) cb({ ok: true });
    broadcastRoom(room);
  });

  socket.on('game:adjustStat', (_payload, cb) => {
    // v1.1：移除手動調整能力值，所有增減皆由卡片與自動檢定套用
    if (cb) cb({ ok: false, error: '已移除手動調整能力值，所有能力變化皆由卡片與檢定自動套用。' });
  });

  socket.on('game:rollDice', ({ count, reason }) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx) return;
    const { room, player } = ctx;
    const res = rollBetrayalDice(count);
    const label = String(reason || '一般檢定').slice(0, 20);
    room.lastDice = { playerName: player.name, reason: label, ...res, time: Date.now() };
    addLog(room, `🎲「${player.name}」進行【${label}】擲出 ${res.count} 顆骰：[${res.results.join(', ')}] ＝ ${res.total} 點`, 'dice');
    broadcastRoom(room);
  });

  socket.on('game:triggerHauntTest', ({ hauntId }) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx || ctx.room.phase === 'lobby') return;
    if (ctx.room.phase === 'ended') {
      ctx.room.phase = 'explore';
      ctx.room.haunt = null;
    }
    const curTile = findTile(ctx.room, ctx.player.floor, ctx.player.x, ctx.player.y);
    triggerHaunt(ctx.room, ctx.player, hauntId || null, {
      roomId: curTile ? curTile.id : null,
      roomName: curTile ? `${curTile.icon} ${curTile.name}` : '測試房間',
      omenCardId: null,
      omenCardName: '手動測試觸發'
    });
    broadcastRoom(ctx.room);
  });

  socket.on('haunt:attemptObjective', (_payload, cb) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx) return;
    const { room, player } = ctx;
    const res = executeHauntObjective(room, player);
    if (cb) cb(res);
    if (res.ok) broadcastRoom(room);
  });

  socket.on('game:endTurn', () => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx || (ctx.room.phase !== 'explore' && ctx.room.phase !== 'haunt')) return;
    advanceTurn(ctx.room);
  });

  socket.on('npc:move', ({ instanceId, dx, dy, floor }) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx || ctx.room.phase !== 'haunt') return;
    const { room, player } = ctx;
    const npc = room.npcs.find((n) => n.instanceId === instanceId);
    if (!npc) return;
    const isTraitor = room.haunt && room.haunt.traitorPlayerId === player.playerId;
    if (npc.owner === 'traitor' && !isTraitor && player.playerId !== room.hostPlayerId) return;
    if (floor && ['upper', 'ground', 'basement'].includes(floor)) {
      npc.floor = floor;
      npc.x = 0;
      npc.y = 0;
    } else {
      npc.x = Math.max(-3, Math.min(3, npc.x + Math.max(-1, Math.min(1, Number(dx) || 0))));
      npc.y = Math.max(-3, Math.min(3, npc.y + Math.max(-1, Math.min(1, Number(dy) || 0))));
    }
    const tile = findTile(room, npc.floor, npc.x, npc.y);
    addLog(room, `${npc.avatar} ${npc.name} 移動到了${tile ? `【${tile.icon} ${tile.name}】` : `(${npc.x},${npc.y})`}。`, 'npc');
    broadcastRoom(room);
  });

  socket.on('npc:adjustHp', ({ instanceId, delta }) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx || ctx.room.phase !== 'haunt') return;
    const npc = ctx.room.npcs.find((n) => n.instanceId === instanceId);
    if (!npc) return;
    npc.hp = Math.max(0, Math.min(npc.maxHp, npc.hp + (delta > 0 ? 1 : -1)));
    addLog(ctx.room, `${npc.avatar} ${npc.name} 狀態值變為 ${npc.hp}/${npc.maxHp}。`, 'npc');
    broadcastRoom(ctx.room);
  });

  socket.on('npc:say', ({ instanceId }) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx || ctx.room.phase !== 'haunt') return;
    const npc = ctx.room.npcs.find((n) => n.instanceId === instanceId);
    if (!npc || !npc.quotes.length) return;
    const quote = npc.quotes[Math.floor(Math.random() * npc.quotes.length)];
    npc.lastQuote = quote;
    addLog(ctx.room, `${npc.avatar} ${npc.name}：${quote}`, 'npc');
    broadcastRoom(ctx.room);
  });

  socket.on('game:resetToLobby', () => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx || ctx.player.playerId !== ctx.room.hostPlayerId) return;
    const { room } = ctx;
    if (room.botTimer) { clearTimeout(room.botTimer); room.botTimer = null; }
    room.phase = 'lobby';
    room.haunt = null;
    room.npcs = [];
    room.pendingTile = null;
    room.lastCard = null;
    room.lastDice = null;
    addLog(room, `房主重置了房間，回到選角大廳。`, 'system');
    broadcastRoom(room);
  });

  socket.on('chat:send', ({ text }) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx) return;
    const msg = String(text || '').trim().slice(0, 140);
    if (!msg) return;
    ctx.room.chat.push({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      sender: ctx.player.name,
      text: msg,
      time: new Date().toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit' })
    });
    if (ctx.room.chat.length > 60) ctx.room.chat.shift();
    broadcastRoom(ctx.room);
  });

  socket.on('disconnect', () => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx) return;
    ctx.player.connected = false;
    ctx.player.socketId = null;
    addLog(ctx.room, `「${ctx.player.name}」暫時離線了。`, 'system');
    broadcastRoom(ctx.room);
  });
});

server.listen(PORT, () => {
  console.log(`圍桌小屋伺服器已啟動：http://localhost:${PORT}`);
});
