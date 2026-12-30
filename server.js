const path = require('path');
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const CHARACTERS = require('./data/characters');
const NPC_DEFS = require('./data/npcs');
const { STARTING_ROOMS, ROOM_DECK } = require('./data/rooms');
const CARDS = require('./data/cards');
const HAUNTS = require('./data/haunts');
const { getPlugin } = require('./data/hauntPlugins');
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
  room.hauntState = null;
  if (room.tiles) {
    for (const t of Object.values(room.tiles)) {
      if (!t) continue;
      t.collapsed = false; t.collapseCracks = 0; t.hasTentacle = false; t.cursed = false; t.lockedExit = false;
    }
  }
  for (const p of (room.players || [])) {
    p.infectionStacks = 0;
    p.lastCursedRound = -1;
    p.convertedToTraitor = false;
    p.passiveUsed_p4Shield = false;
    p.passiveUsed_p5Cheers = false;
    p.passiveUsed_p6Reroll = false;
    p.pettedNianGao = false;
  }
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

function ensurePlayerV2Fields(player) {
  if (!player.cardDiceBonus) {
    player.cardDiceBonus = { speed: 0, might: 0, sanity: 0, knowledge: 0, all: 0 };
  }
  if (!Array.isArray(player.pendingStatChoiceQueue)) {
    player.pendingStatChoiceQueue = [];
  }
  if (!Array.isArray(player.pendingDicePromptQueue)) {
    player.pendingDicePromptQueue = [];
  }
  if (typeof player.alive !== 'boolean') {
    player.alive = true;
  }
}

function getPlayerDiceBonus(player, stat) {
  ensurePlayerV2Fields(player);
  const b = player.cardDiceBonus;
  return (Number(b[stat]) || 0) + (Number(b.all) || 0);
}

function getPlayerStatTracks(player) {
  ensurePlayerV2Fields(player);
  const ch = CHARACTERS.find((c) => c.id === player.characterId);
  const st = getCharStats(ch, player.variant);
  if (!st) return null;
  const out = {};
  for (const k of ['speed', 'might', 'sanity', 'knowledge']) {
    const idx = Math.max(0, Math.min(7, player.statsIndex[k] ?? st[k].start));
    out[k] = {
      track: st[k].track,
      start: st[k].start,
      current: idx,
      value: st[k].track[idx],
      bonusDice: getPlayerDiceBonus(player, k)
    };
  }
  return out;
}

function checkHauntWinConditions(room) {
  if (room.phase !== 'haunt' || !room.haunt) return false;
  const h = room.haunt;
  const pc = h.phaseConfig;
  if (!pc) return false;

  if (h.ffa) {
    const aliveList = room.players.filter((p) => p.alive !== false);
    const limit = Math.max(1, Math.ceil(room.players.length / 2));
    if (aliveList.length <= limit) {
      room.phase = 'ended';
      h.winner = 'survivors';
      h.winReason = `大逃殺結束！僅剩半數倖存者（${aliveList.map((p) => p.name).join('、')}）存活獲勝！`;
      addLog(room, `🏆 遊戲結束！${h.winReason}`, 'haunt');
      return true;
    }
    return false;
  }

  if (!h.coop && pc.traitor) {
    const aliveSurvivors = room.players.filter((p) => p.playerId !== h.traitorPlayerId && p.alive);
    if (aliveSurvivors.length === 0) {
      room.phase = 'ended';
      h.winner = 'traitor';
      h.winReason = `叛徒「${h.traitorPlayerName || '叛徒'}」將所有生存者的能力刻度擊落至 💀 骷髏頭，全員覆滅！`;
      addLog(room, `🏁 遊戲結束！${h.winReason}`, 'haunt');
      return true;
    }
    if (h.traitorKills >= pc.traitor.killGoal && h.traitorRangedHits >= pc.traitor.minRangedHitsForKoWin) {
      room.phase = 'ended';
      h.winner = 'traitor';
      h.winReason = `叛徒「${h.traitorPlayerName || '叛徒'}」成功遠距擊殺 ${h.traitorKills} 名生存者（命中 ${h.traitorRangedHits} 次）獲勝！`;
      addLog(room, `🏁 遊戲結束！${h.winReason}`, 'haunt');
      return true;
    }
    if (h.traitorRangedHits >= pc.traitor.curseGoal) {
      room.phase = 'ended';
      h.winner = 'traitor';
      h.winReason = `叛徒「${h.traitorPlayerName || '叛徒'}」的遠距詛咒命中累計達 ${h.traitorRangedHits}/${pc.traitor.curseGoal} 次，強勢獲勝！`;
      addLog(room, `🏁 遊戲結束！${h.winReason}`, 'haunt');
      return true;
    }
  }

  if (h.survivorPhase2Hits >= pc.survivor.phase2Goal) {
    room.phase = 'ended';
    h.winner = 'survivors';
    h.winReason = h.coop
      ? `全隊完成階段①整備並以「${pc.survivor.relicName}」達成全部 ${pc.survivor.phase2Goal} 次封印檢定，合作成功！`
      : `生存者運用「${pc.survivor.relicName}」累計擊中叛徒 ${h.survivorPhase2Hits}/${pc.survivor.phase2Goal} 次，成功逆轉獲勝！`;
    addLog(room, `🏆 遊戲結束！${h.winReason}`, 'haunt');
    return true;
  }
  return false;
}

function autoAllocateStatChoice(room, player, choiceObj) {
  const poolStats = choiceObj.pool === 'physical' ? ['speed', 'might'] : ['sanity', 'knowledge'];
  const ch = CHARACTERS.find((c) => c.id === player.characterId);
  const st = getCharStats(ch, player.variant);
  const sign = choiceObj.delta > 0 ? 1 : -1;
  const steps = Math.abs(choiceObj.delta);
  for (let i = 0; i < steps; i++) {
    const idxA = player.statsIndex[poolStats[0]] ?? 3;
    const idxB = player.statsIndex[poolStats[1]] ?? 3;
    const valA = st ? st[poolStats[0]].track[idxA] : idxA;
    const valB = st ? st[poolStats[1]].track[idxB] : idxB;
    let pick;
    if (sign > 0) {
      pick = (idxA <= idxB) ? poolStats[0] : poolStats[1];
    } else {
      // Avoid skull death when possible
      if (idxA <= 1 && idxB > 1) pick = poolStats[1];
      else if (idxB <= 1 && idxA > 1) pick = poolStats[0];
      else pick = (valA >= valB) ? poolStats[0] : poolStats[1];
    }
    adjustPlayerStat(room, player, pick, sign, `【${choiceObj.label || '能力分配'}】`);
  }
}

function queueStatChoice(room, player, pool, delta, label) {
  ensurePlayerV2Fields(player);
  const d = Math.max(-4, Math.min(4, Math.trunc(Number(delta) || 0)));
  if (d === 0) return;
  const stats = pool === 'physical' ? ['speed', 'might'] : ['sanity', 'knowledge'];
  const item = {
    id: `sc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    pool,
    stats,
    delta: d,
    remaining: Math.abs(d),
    sign: d > 0 ? 1 : -1,
    label: label || (pool === 'physical' ? '肉體調整' : '精神調整')
  };
  if (player.isBot) {
    autoAllocateStatChoice(room, player, item);
  } else {
    player.pendingStatChoiceQueue.push(item);
    const poolName = pool === 'physical' ? '肉體（速度/力量）' : '精神（理智/知識）';
    addLog(room, `⚠️ 請「${player.name}」在彈出選單中分配 ${poolName} ${d > 0 ? '+' : ''}${d} 刻度（${item.label}）。`, 'stat');
  }
}

function executeTraitorRangedAttack(room, traitor, targetPlayerId) {
  if (room.phase !== 'haunt' || !room.haunt) return { ok: false, error: '目前不是作祟階段。' };
  const h = room.haunt;
  const pc = h.phaseConfig;
  if (!pc || h.coop || !pc.traitor) return { ok: false, error: '此劇本沒有叛徒遠距攻擊。' };
  if (h.traitorPlayerId !== traitor.playerId) return { ok: false, error: '只有叛徒可以發動遠距攻擊！' };
  if (h.traitorPhase < 2) return { ok: false, error: '尚未完成階段①儀式檢定，還不能發動遠距攻擊！' };
  if (traitor.lastHauntActionRound === room.round) return { ok: false, error: '你這一輪已經執行過劇本行動了！' };
  if ((h.tHitsThisRound || 0) >= pc.traitor.attackPerRoundCap) {
    return { ok: false, error: `本輪遠距攻擊已達上限（${pc.traitor.attackPerRoundCap} 次）。` };
  }

  const livingSurvivors = room.players.filter((p) => p.playerId !== h.traitorPlayerId && p.alive);
  if (livingSurvivors.length === 0) return { ok: false, error: '場上沒有存活的生存者。' };
  let target = livingSurvivors.find((p) => p.playerId === targetPlayerId);
  if (!target) {
    target = livingSurvivors.slice().sort((a, b) => {
      const minA = Math.min(...Object.values(a.statsIndex));
      const minB = Math.min(...Object.values(b.statsIndex));
      return minA - minB;
    })[0];
  }

  traitor.lastHauntActionRound = room.round;
  const stat = pc.traitor.prepStat || 'might';
  const statLabels = { speed: '速度', might: '力量', sanity: '理智', knowledge: '知識' };
  const ch = CHARACTERS.find((c) => c.id === traitor.characterId);
  const st = getCharStats(ch, traitor.variant);
  const baseDice = st ? st[stat].track[traitor.statsIndex[stat] ?? 3] : 3;
  const cardBonus = getPlayerDiceBonus(traitor, stat);
  const hauntBonus = Number(pc.traitor.bonusDice) || 0;
  const dieCount = Math.max(1, Math.min(8, baseDice + cardBonus + hauntBonus));
  const roll = rollBetrayalDice(dieCount);
  const targetNum = pc.traitor.attackTarget || 5;
  const passed = roll.total >= targetNum;
  const poolName = pc.traitor.attackPool === 'mental' ? '精神' : '肉體';

  room.lastDice = {
    playerName: traitor.name,
    reason: `【遠距詛咒 → ${target.name}】${statLabels[stat]}（${baseDice}${cardBonus ? (cardBonus > 0 ? `+${cardBonus}` : cardBonus) : ''}+${hauntBonus}＝${dieCount} 顆，需 ≥ ${targetNum}）`,
    ...roll,
    time: Date.now()
  };

  if (passed) {
    h.traitorRangedHits = (h.traitorRangedHits || 0) + 1;
    h.tHitsThisRound = (h.tHitsThisRound || 0) + 1;
    addLog(room, `🩸「${traitor.name}」遠距詛咒命中「${target.name}」（擲出 ${roll.total} ≥ ${targetNum}）！造成 ${poolName} -${pc.traitor.damagePerHit} 刻度傷害（累計 ${h.traitorRangedHits}/${pc.traitor.curseGoal}）！`, 'haunt');
    queueStatChoice(room, target, pc.traitor.attackPool, -pc.traitor.damagePerHit, `${traitor.name} 的遠距詛咒`);
    checkHauntWinConditions(room);
  } else {
    addLog(room, `💨「${traitor.name}」對「${target.name}」發動遠距攻擊，擲出 ${roll.total}（需 ≥ ${targetNum}）未命中！`, 'dice');
  }

  return { ok: true, passed, total: roll.total, target: targetNum, targetName: target.name };
}

// ===== v3.0 原版《山中小屋》同格對抗戰鬥系統（差值無上限） =====
function isCombatHostile(room, aId, bId) {
  if (!room.haunt || aId === bId) return false;
  if (room.haunt.ffa) return true;
  if (room.haunt.coop) return false;
  const tId = room.haunt.traitorPlayerId;
  const aIsTraitor = aId === tId || (room.npcs || []).some((n) => n.instanceId === aId && n.owner === 'traitor');
  const bIsTraitor = bId === tId || (room.npcs || []).some((n) => n.instanceId === bId && n.owner === 'traitor');
  return aIsTraitor !== bIsTraitor;
}

function getCombatActor(room, id, kind) {
  if (kind === 'npc') {
    const n = (room.npcs || []).find((x) => x.instanceId === id);
    if (!n || n.hp <= 0) return null;
    return { kind: 'npc', id: n.instanceId, name: `${n.avatar}${n.name}`, ref: n, floor: n.floor, x: n.x, y: n.y, isBot: true };
  }
  const p = room.players.find((x) => x.playerId === id);
  if (!p || p.alive === false) return null;
  return { kind: 'player', id: p.playerId, name: p.name, ref: p, floor: p.floor, x: p.x, y: p.y, isBot: Boolean(p.isBot) };
}

function getActorCombatDice(room, actor, stat) {
  if (actor.kind === 'npc') {
    return Math.max(1, Math.min(8, Number(actor.ref[stat] || actor.ref.power) || 3));
  }
  const p = actor.ref;
  const ch = CHARACTERS.find((c) => c.id === p.characterId);
  const st = getCharStats(ch, p.variant);
  const base = st ? st[stat].track[p.statsIndex[stat] ?? 3] : 3;
  const cardBonus = getPlayerDiceBonus(p, stat);
  const isTraitor = room.haunt && !room.haunt.coop && !room.haunt.ffa && room.haunt.traitorPlayerId === p.playerId;
  const fam = room.haunt && room.haunt.hauntFamily;
  const traitBonus = (isTraitor && (fam === 'hunt_combat' || fam === 'sanity_duel')) ? 2 : 0;
  return Math.max(1, Math.min(8, base + cardBonus + traitBonus));
}

function resolvePendingCombat(room) {
  const c = room.pendingCombat;
  if (!c) return;
  const att = c.attacker;
  const def = c.defender;
  const diff = Math.abs(att.total - def.total); // 原版無上限差值傷害
  const poolName = c.pool === 'mental' ? '精神' : '肉體';
  c.diff = diff;

  if (diff === 0) {
    addLog(room, `⚖️【對抗平手】「${att.name}」(${att.total}) vs 「${def.name}」(${def.total}) 戰平，雙方皆未受傷！`, 'dice');
    room.pendingCombat = null;
    return;
  }

  const loserSide = att.total > def.total ? def : att;
  const winnerSide = att.total > def.total ? att : def;
  addLog(
    room,
    `💥【對抗結算】「${winnerSide.name}」(${winnerSide.total}) 擊敗「${loserSide.name}」(${loserSide.total})！差值 ${diff} → 「${loserSide.name}」承受 ${poolName} -${diff} 刻度傷害！`,
    'haunt'
  );

  if (loserSide.kind === 'npc') {
    const npc = (room.npcs || []).find((n) => n.instanceId === loserSide.id);
    if (npc) {
      npc.hp = Math.max(0, npc.hp - Math.max(1, Math.ceil(diff / 2)));
      addLog(room, `🩸 ${npc.avatar}${npc.name} HP 剩餘 ${npc.hp}/${npc.maxHp}${npc.hp <= 0 ? '（已被擊倒！）' : ''}`, 'npc');
    }
  } else {
    const lp = room.players.find((p) => p.playerId === loserSide.id);
    if (lp) {
      queueStatChoice(room, lp, c.pool, -diff, `對抗戰敗（${winnerSide.name}）`);
    }
  }
  room.pendingCombat = null;
  checkHauntWinConditions(room);
}

function getSameTileEnemies(room, player) {
  if (room.phase !== 'haunt' || !room.haunt || player.alive === false) return [];
  const list = [];
  for (const other of room.players) {
    if (other.playerId === player.playerId || other.alive === false) continue;
    if (other.floor === player.floor && other.x === player.x && other.y === player.y && isCombatHostile(room, player.playerId, other.playerId)) {
      list.push({ id: other.playerId, kind: 'player', name: other.name });
    }
  }
  for (const npc of (room.npcs || [])) {
    if (npc.hp <= 0 || npc.owner !== 'traitor') continue;
    if (npc.floor === player.floor && npc.x === player.x && npc.y === player.y && isCombatHostile(room, player.playerId, npc.instanceId)) {
      list.push({ id: npc.instanceId, kind: 'npc', name: `${npc.avatar}${npc.name}` });
    }
  }
  return list;
}

function executeFfaAttack(room, attacker, targetPlayerId) {
  if (room.phase !== 'haunt' || !room.haunt || !room.haunt.ffa) return { ok: false, error: '目前不是互相殘殺劇本。' };
  if (attacker.alive === false) return { ok: false, error: '你已陣亡，無法攻擊。' };
  if (attacker.lastHauntActionRound === room.round) return { ok: false, error: '你這一輪已經行動過了！' };
  const target = room.players.find((p) => p.playerId === targetPlayerId && p.playerId !== attacker.playerId && p.alive !== false);
  if (!target) return { ok: false, error: '找不到可攻擊的目標玩家。' };

  attacker.lastHauntActionRound = room.round;
  const ch = CHARACTERS.find((c) => c.id === attacker.characterId);
  const st = getCharStats(ch, attacker.variant);
  const baseDice = st ? st.might.track[attacker.statsIndex.might ?? 3] : 3;
  const bonus = getPlayerDiceBonus(attacker, 'might') + 2;
  const dieCount = Math.max(1, Math.min(8, baseDice + bonus));
  const roll = rollBetrayalDice(dieCount);
  const passed = roll.total >= 4;

  room.lastDice = {
    playerName: attacker.name,
    reason: `【大逃殺攻擊 → ${target.name}】力量（${dieCount} 顆，需 ≥ 4）`,
    ...roll,
    time: Date.now()
  };

  if (passed) {
    addLog(room, `⚔️「${attacker.name}」在互相殘殺中擊中「${target.name}」（${roll.total} ≥ 4），造成肉體 -1 刻度！`, 'haunt');
    queueStatChoice(room, target, 'physical', -1, `${attacker.name} 的奪命攻擊`);
    checkHauntWinConditions(room);
  } else {
    addLog(room, `💨「${attacker.name}」攻擊「${target.name}」擲出 ${roll.total}（需 ≥ 4）未命中！`, 'dice');
  }
  return { ok: true, passed, total: roll.total };
}

function executeHauntObjective(room, player) {
  if (room.phase !== 'haunt' || !room.haunt) return { ok: false, error: '目前不是作祟階段。' };
  ensurePlayerV2Fields(player);
  if (!player.alive) return { ok: false, error: '你已經陣亡，無法再執行劇本互動。' };
  const h = room.haunt;
  const pc = h.phaseConfig;
  const isTraitor = !h.coop && h.traitorPlayerId === player.playerId;

  if (player.lastHauntActionRound === room.round) {
    return { ok: false, error: '你這一輪已經執行過劇本互動了，請等下一輪！' };
  }

  // Traitor Phase 2 delegates to ranged attack
  if (isTraitor && pc && h.traitorPhase >= 2) {
    return executeTraitorRangedAttack(room, player, null);
  }

  const statLabels = { speed: '速度', might: '力量', sanity: '理智', knowledge: '知識' };
  const ch = CHARACTERS.find((c) => c.id === player.characterId);
  const st = getCharStats(ch, player.variant);

  // Two-phase logic
  if (pc) {
    if (!isTraitor) {
      if (h.survivorPhase === 1) {
        if ((h.sPrepThisRound || 0) >= pc.survivor.prepPerRoundCap) {
          return { ok: false, error: `本輪全隊整備檢定已達上限（${pc.survivor.prepPerRoundCap} 次），請等下一輪！` };
        }
        const targetObj = findMatchingTargetAtPlayer(room, player);
        if (!targetObj) {
          const remaining = getActiveTargetsForPlayer(room, player).filter((t) => !t.done);
          const floorNames = { upper: '二樓', ground: '一樓', basement: '地下室' };
          const hint = remaining.map((t) => {
            const pos = getLiveTargetPos(room, t);
            return `${t.label}（${floorNames[pos.floor] || pos.floor} ${pos.x},${pos.y}）`;
          }).join('、');
          return { ok: false, error: `階段①：請先移動到目標房進行整備！未完成：${hint || '無'}` };
        }
        player.lastHauntActionRound = room.round;
        const stat = pc.survivor.prepStat || 'knowledge';
        const targetNum = pc.survivor.prepTarget || 4;
        const baseDice = st ? st[stat].track[player.statsIndex[stat] ?? 3] : 3;
        const cardBonus = getPlayerDiceBonus(player, stat);
        const dieCount = Math.max(1, Math.min(8, baseDice + cardBonus));
        const roll = rollBetrayalDice(dieCount);
        const passed = roll.total >= targetNum;
        room.lastDice = {
          playerName: player.name,
          reason: `【階段①整備：${targetObj.label}】${statLabels[stat]}（${dieCount} 顆，需 ≥ ${targetNum}）`,
          ...roll,
          time: Date.now()
        };
        if (passed) {
          targetObj.done = true;
          targetObj.doneBy = player.name;
          h.survivorPrepDone = (h.survivorPrepDone || 0) + 1;
          h.sPrepThisRound = (h.sPrepThisRound || 0) + 1;
          h.survivorProgress = h.survivorPrepDone;
          addLog(room, `✅「${player.name}」在【${targetObj.label}】完成整備檢定（${roll.total} ≥ ${targetNum}），階段①進度 ${h.survivorPrepDone}/${pc.survivor.prepGoal}！`, 'haunt');
          if (h.survivorPrepDone >= pc.survivor.prepGoal && !h.survivorHasRelic) {
            h.survivorHasRelic = true;
            h.survivorPhase2UnlockRound = room.round + 1;
            addLog(room, `🗝️ 生存者成功取得「${pc.survivor.relicName}」！將於第 ${h.survivorPhase2UnlockRound} 輪解鎖階段②（+${pc.survivor.phase2BonusDice} 骰）！`, 'haunt');
          }
        } else {
          addLog(room, `❌「${player.name}」在【${targetObj.label}】整備檢定擲出 ${roll.total}（需 ≥ ${targetNum}）未成功。`, 'dice');
        }
        return { ok: true, passed, total: roll.total, target: targetNum, targetLabel: targetObj.label };
      } else {
        // Survivor Phase 2: Relic Strike / Seal
        if ((h.sHitsThisRound || 0) >= pc.survivor.phase2PerRoundCap) {
          return { ok: false, error: `本輪全隊階段②行動已達上限（${pc.survivor.phase2PerRoundCap} 次），請等下一輪！` };
        }
        player.lastHauntActionRound = room.round;
        const stat = pc.survivor.phase2Stat || 'knowledge';
        const targetNum = pc.survivor.phase2Target || 4;
        const baseDice = st ? st[stat].track[player.statsIndex[stat] ?? 3] : 3;
        const cardBonus = getPlayerDiceBonus(player, stat);
        const relicBonus = pc.survivor.phase2BonusDice || 0;
        const dieCount = Math.max(1, Math.min(8, baseDice + cardBonus + relicBonus));
        const roll = rollBetrayalDice(dieCount);
        const passed = roll.total >= targetNum;
        room.lastDice = {
          playerName: player.name,
          reason: `【階段②：${pc.survivor.relicName}】${statLabels[stat]}（${dieCount} 顆，需 ≥ ${targetNum}）`,
          ...roll,
          time: Date.now()
        };
        if (passed) {
          h.survivorPhase2Hits = (h.survivorPhase2Hits || 0) + 1;
          h.sHitsThisRound = (h.sHitsThisRound || 0) + 1;
          h.survivorProgress = h.survivorPhase2Hits;
          addLog(room, `⚔️「${player.name}」使用「${pc.survivor.relicName}」檢定成功（${roll.total} ≥ ${targetNum}），階段②進度 ${h.survivorPhase2Hits}/${pc.survivor.phase2Goal}！`, 'haunt');
          checkHauntWinConditions(room);
        } else {
          addLog(room, `❌「${player.name}」使用「${pc.survivor.relicName}」擲出 ${roll.total}（需 ≥ ${targetNum}）未命中！`, 'dice');
        }
        return { ok: true, passed, total: roll.total, target: targetNum, targetLabel: pc.survivor.relicName };
      }
    } else {
      // Traitor Phase 1
      if ((h.tPrepThisRound || 0) >= pc.traitor.prepPerRoundCap) {
        return { ok: false, error: `本輪儀式檢定已達上限（${pc.traitor.prepPerRoundCap} 次），請等下一輪！` };
      }
      const targetObj = findMatchingTargetAtPlayer(room, player);
      if (!targetObj) {
        const remaining = getActiveTargetsForPlayer(room, player).filter((t) => !t.done);
        const floorNames = { upper: '二樓', ground: '一樓', basement: '地下室' };
        const hint = remaining.map((t) => {
          const pos = getLiveTargetPos(room, t);
          return `${t.label}（${floorNames[pos.floor] || pos.floor} ${pos.x},${pos.y}）`;
        }).join('、');
        return { ok: false, error: `階段①：請先移動到儀式目標房！未完成：${hint || '無'}` };
      }
      player.lastHauntActionRound = room.round;
      const stat = pc.traitor.prepStat || 'might';
      const targetNum = pc.traitor.prepTarget || 4;
      const baseDice = st ? st[stat].track[player.statsIndex[stat] ?? 3] : 3;
      const cardBonus = getPlayerDiceBonus(player, stat);
      const dieCount = Math.max(1, Math.min(8, baseDice + cardBonus));
      const roll = rollBetrayalDice(dieCount);
      const passed = roll.total >= targetNum;
      room.lastDice = {
        playerName: player.name,
        reason: `【叛徒階段①：${targetObj.label}】${statLabels[stat]}（${dieCount} 顆，需 ≥ ${targetNum}）`,
        ...roll,
        time: Date.now()
      };
      if (passed) {
        targetObj.done = true;
        targetObj.doneBy = player.name;
        h.traitorPrepDone = (h.traitorPrepDone || 0) + 1;
        h.tPrepThisRound = (h.tPrepThisRound || 0) + 1;
        h.traitorProgress = h.traitorPrepDone;
        addLog(room, `🩸「${player.name}」在【${targetObj.label}】完成儀式檢定（${roll.total} ≥ ${targetNum}），階段①進度 ${h.traitorPrepDone}/${pc.traitor.prepGoal}！`, 'haunt');
        if (h.traitorPrepDone >= pc.traitor.prepGoal && !h.traitorPhase2UnlockRound) {
          h.traitorPhase2UnlockRound = room.round + 1;
          addLog(room, `🔥 叛徒「${player.name}」已完成儀式！將於第 ${h.traitorPhase2UnlockRound} 輪解鎖階段②遠距攻擊（+${pc.traitor.bonusDice} 骰）！`, 'haunt');
        }
      } else {
        addLog(room, `❌「${player.name}」在【${targetObj.label}】儀式檢定擲出 ${roll.total}（需 ≥ ${targetNum}）未成功。`, 'dice');
      }
      return { ok: true, passed, total: roll.total, target: targetNum, targetLabel: targetObj.label };
    }
  }

  return { ok: false, error: '找不到劇本階段設定。' };
}

function triggerHaunt(room, triggeringPlayer, forcedHauntId = null, triggerMeta = null) {
  if (room.phase === 'haunt' || room.phase === 'ended') return;
  const resolvedId = forcedHauntId || resolveHauntId(triggerMeta && triggerMeta.roomId, triggerMeta && triggerMeta.omenCardId);
  const hauntDef =
    HAUNTS.find((h) => h.id === resolvedId) ||
    HAUNTS[Math.floor(Math.random() * HAUNTS.length)];

  const pc = hauntDef.phaseConfig || null;
  const isFfa = Boolean(pc ? pc.ffa : hauntDef.ffa);
  const isCoop = Boolean(pc ? pc.coop : hauntDef.coop);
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
    roundLimit: isCoop ? 12 : 12
  };
  const roundLimit = (pc && pc.roundLimit) ? pc.roundLimit : (cfg.roundLimit || 12);

  room.phase = 'haunt';
  room.players.forEach((pl) => {
    ensurePlayerV2Fields(pl);
    pl.lastHauntActionRound = null;
  });
  room.haunt = {
    eventUid: `haunt_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    id: hauntDef.id,
    title: hauntDef.title,
    specialMechanic: hauntDef.specialMechanic || 'spawnTentacle',
    specialMechanicLabel: hauntDef.specialMechanicLabel || '🐙 長出觸手',
    specialMechanicDesc: hauntDef.specialMechanicDesc || '',
    balanceConfig: (typeof hauntDef !== 'undefined' ? hauntDef.balanceConfig : (typeof hDef !== 'undefined' ? hDef.balanceConfig : null)) || null,
    survivorGoal: ((typeof hauntDef !== 'undefined' && hauntDef.balanceConfig && hauntDef.balanceConfig.survivorGoal != null) ? hauntDef.balanceConfig.survivorGoal : undefined) ?? ((typeof hDef !== 'undefined' && hDef.balanceConfig && hDef.balanceConfig.survivorGoal != null) ? hDef.balanceConfig.survivorGoal : 5),
    stepGuide: (typeof hauntDef !== 'undefined' ? hauntDef.stepGuide : (typeof hDef !== 'undefined' ? hDef.stepGuide : null)) || null,
    survivorCheckDC: ((typeof hauntDef !== 'undefined' && hauntDef.balanceConfig && hauntDef.balanceConfig.survivorCheckDC != null) ? hauntDef.balanceConfig.survivorCheckDC : undefined) ?? 4,
    traitorBonusDice: ((typeof hauntDef !== 'undefined' && hauntDef.balanceConfig && hauntDef.balanceConfig.traitorBonusDice != null) ? hauntDef.balanceConfig.traitorBonusDice : undefined) ?? 1,
    villainAttacksPerRound: ((typeof hauntDef !== 'undefined' && hauntDef.balanceConfig && hauntDef.balanceConfig.villainAttacksPerRound != null) ? hauntDef.balanceConfig.villainAttacksPerRound : undefined) ?? 2,
    mechanicUsedRound: -1,
    triggerText: hauntDef.triggerText,
    coop: isCoop,
    ffa: isFfa,
    hauntFamily: hauntDef.hauntFamily || (isCoop ? 'coop_crisis' : isFfa ? 'free_for_all' : 'hunt_combat'),
    hauntFamilyLabel: hauntDef.hauntFamilyLabel || (isCoop ? '🤝 協力災難本' : isFfa ? '⚔️ 互相殘殺本' : '🐺 獵殺肉搏本'),
    combatType: hauntDef.combatType || 'physical',
    phaseConfig: pc,
    traitorPlayerId: (isCoop || isFfa) ? null : triggeringPlayer.playerId,
    traitorPlayerName: (isCoop || isFfa) ? null : triggeringPlayer.name,
    triggeredByPlayerName: triggeringPlayer.name,
    triggeredByRoomName: (triggerMeta && triggerMeta.roomName) || '未知房間',
    triggeredByOmenName: (triggerMeta && triggerMeta.omenCardName) || '手動測試觸發',
    objectiveConfig: cfg,
    survivorPhase: 1,
    survivorPrepDone: 0,
    survivorHasRelic: false,
    survivorPhase2UnlockRound: null,
    survivorPhase2Hits: 0,
    traitorPhase: 1,
    traitorPrepDone: 0,
    traitorPhase2UnlockRound: null,
    traitorRangedHits: 0,
    traitorKills: 0,
    sPrepThisRound: 0,
    sHitsThisRound: 0,
    tPrepThisRound: 0,
    tHitsThisRound: 0,
    survivorProgress: 0,
    survivorGoal: pc ? pc.survivor.prepGoal : (cfg.survivorGoal || 3),
    traitorProgress: 0,
    traitorGoal: pc && pc.traitor ? pc.traitor.prepGoal : (cfg.traitorGoal || 3),
    startRound: room.round,
    roundLimit,
    deadlineRound: room.round + roundLimit,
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
      speed: def ? (def.speed || 3) : 3,
      might: def ? (def.might || def.power || 3) : 3,
      sanity: def ? (def.sanity || 3) : 3,
      knowledge: def ? (def.knowledge || 3) : 3,
      power: def ? (def.might || def.power || 3) : 3,
      hp: def ? def.hp : 3,
      maxHp: def ? def.maxHp : 3,
      movesLeft: null,
      lastAttackRound: null,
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
  room.haunt.traitorTargets = traitorTargets;
  if (!pc) {
    room.haunt.survivorGoal = survivorTargets.length || 3;
    room.haunt.traitorGoal = traitorTargets.length || (isCoop ? 0 : 3);
  }

  addLog(room, `🚨 作祟觸發！《${hauntDef.title}》開始了！`, 'haunt');
  addLog(room, `📍 請前往地圖上的發光目標格進行互動！`, 'system');
  addLog(room, hauntDef.triggerText, 'haunt');
  addLog(room, isCoop ? `🤝 本劇本為【無叛徒合作危機】！所有玩家請一同合作完成目標！` : `秘密手冊已分別私訊給「叛徒」與「生存者」，請點開「秘密手冊」分頁查看！`, 'system');
  if (!isCoop && !isFfa) {
    const traitorNpcs = room.npcs.filter((n) => n.owner === 'traitor');
    if (traitorNpcs.length > 0) {
      traitorNpcs.forEach((n) => {
        if (!room.turnOrder.includes(n.instanceId)) room.turnOrder.push(n.instanceId);
      });
      addLog(room, `🔄 反派 NPC（${traitorNpcs.map((n) => `${n.avatar}${n.name}`).join('、')}）已正式加入行動輪次順序！`, 'npc');
    }
  }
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
  ensurePlayerV2Fields(player);
  const labels = { speed: '速度', might: '力量', sanity: '理智', knowledge: '知識' };
  const cur = player.statsIndex[stat] ?? 3;
  const minIdx = room.phase === 'haunt' ? 0 : 1; // 探索階段不可死，作祟階段扣到 0(💀) 才死亡
  const next = Math.max(minIdx, Math.min(7, cur + delta));
  player.statsIndex[stat] = next;
  const ch = CHARACTERS.find((c) => c.id === player.characterId);
  const st = getCharStats(ch, player.variant);
  const val = next === 0 ? '💀(死亡)' : (st ? st[stat].track[next] : next);
  if (room.phase === 'explore' && cur + delta <= 0) {
    addLog(room, `${reasonText ? reasonText + '：' : ''}「${player.name}」的${labels[stat]}已達探索階段最低安全刻度（${val}，不會提前死亡）。`, 'stat');
  } else {
    addLog(room, `${reasonText ? reasonText + '：' : ''}「${player.name}」的${labels[stat]}變為 ${val}（刻度 ${next}/7）。`, 'stat');
  }
  if (room.phase === 'haunt' && next === 0 && player.alive) {
    player.alive = false;
    addLog(room, `💀「${player.name}」的${labels[stat]}刻度歸零（骷髏頭），不幸陣亡！`, 'haunt');
    if (room.haunt && !room.haunt.coop && player.playerId !== room.haunt.traitorPlayerId) {
      room.haunt.traitorKills = (room.haunt.traitorKills || 0) + 1;
    }
    checkHauntWinConditions(room);
  }
}

function performCardDraw(room, player, type) {
  if (!['event', 'item', 'omen'].includes(type)) return null;
  const card = drawCard(room, type);
  if (!card) return null;
  const typeNames = { event: '事件', item: '道具', omen: '預兆' };

  const statLabels = { speed: '速度', might: '力量', sanity: '理智', knowledge: '知識' };
  const appliedEffects = [];
  ensurePlayerV2Fields(player);
  const applyEffList = (list, ctxLabel) => {
    if (!Array.isArray(list)) return;
    for (const eff of list) {
      if (!eff) continue;
      if (eff.hideStats) {
        player.hideStats = true;
        player.hideStatsLabel = String(eff.label || '隱藏能力');
        appliedEffects.push(`對他人隱藏能力（${player.hideStatsLabel}）`);
        addLog(room, `🕶️ 「${player.name}」觸發隱藏機制：${player.hideStatsLabel}，其他玩家暫時看不到能力數值！`, 'system');
      } else if (eff.kind === 'diceBonus' && eff.stat && Number(eff.delta)) {
        const d = Math.max(-2, Math.min(2, Number(eff.delta)));
        const key = ['speed', 'might', 'sanity', 'knowledge', 'all'].includes(eff.stat) ? eff.stat : 'all';
        player.cardDiceBonus[key] = Math.max(-3, Math.min(4, (player.cardDiceBonus[key] || 0) + d));
        const label = key === 'all' ? '全檢定' : statLabels[key];
        appliedEffects.push(`${label} ${d > 0 ? '+' : ''}${d} 骰（不移刻度）`);
        addLog(room, `🎲「${player.name}」獲得【${card.name}】效果：${label}檢定 ${d > 0 ? '+' : ''}${d} 顆骰（${eff.label || '道具加成'}）。`, 'stat');
      } else if (eff.kind === 'choice' && (eff.pool === 'physical' || eff.pool === 'mental') && Number(eff.delta)) {
        const d = Math.max(-3, Math.min(3, Number(eff.delta)));
        const poolName = eff.pool === 'physical' ? '肉體' : '精神';
        queueStatChoice(room, player, eff.pool, d, eff.label || card.name);
        appliedEffects.push(`${poolName} ${d > 0 ? '+' : ''}${d}（自選分配）`);
      } else if (eff.stat && ['speed', 'might', 'sanity', 'knowledge'].includes(eff.stat) && Number(eff.delta)) {
        const d = Math.max(-2, Math.min(2, Number(eff.delta)));
        adjustPlayerStat(room, player, eff.stat, d, ctxLabel);
        appliedEffects.push(`${statLabels[eff.stat]}刻度 ${d > 0 ? '+' : ''}${d}`);
      }
    }
  };
  applyEffList(card.autoEffect, `【${card.name}】自動套用`);

  let rollResult = null;
  if (card.autoRoll && card.autoRoll.stat && ['speed', 'might', 'sanity', 'knowledge'].includes(card.autoRoll.stat)) {
    const ar = card.autoRoll;
    const ch = CHARACTERS.find((c) => c.id === player.characterId);
    const st = getCharStats(ch, player.variant);
    const baseDice = st ? st[ar.stat].track[player.statsIndex[ar.stat] ?? 3] : 3;
    const cardBonus = getPlayerDiceBonus(player, ar.stat);
    const dieCount = Math.max(1, Math.min(8, baseDice + cardBonus));
    const target = Number(ar.target) || 3;

    if (player.isBot) {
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
        `🤖🎲（電腦自動檢定）「${player.name}」進行【${card.name}】${statLabels[ar.stat]}檢定（${dieCount} 顆，需 ≥ ${target}）：[${roll.results.join(', ')}] ＝ ${roll.total} → ${passed ? '成功' : '失敗'}！${message}`,
        'dice'
      );
      applyEffList(passed ? ar.onPass : ar.onFail, `【${card.name}】${passed ? '檢定成功' : '檢定失敗'}`);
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
    } else {
      player.pendingDicePromptQueue.push({
        id: `dp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        cardName: card.name,
        cardIcon: card.icon || '🃏',
        stat: ar.stat,
        statLabel: statLabels[ar.stat],
        baseDice,
        cardBonus,
        dieCount,
        target,
        passText: ar.passText || '檢定通過！',
        failText: ar.failText || '檢定失敗！',
        onPass: ar.onPass || [],
        onFail: ar.onFail || []
      });
      addLog(room, `🎲 請「${player.name}」在彈出視窗按下按鈕擲骰進行【${card.name}】${statLabels[ar.stat]}檢定（${dieCount} 顆，需 ≥ ${target}）！`, 'dice');
    }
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
      ffa: Boolean(room.haunt.ffa),
      hauntFamily: room.haunt.hauntFamily || null,
      hauntFamilyLabel: room.haunt.hauntFamilyLabel || null,
      combatType: room.haunt.combatType || 'physical',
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
    currentTurnPlayerId: room.players.some((p) => p.playerId === room.turnOrder[room.turnIndex]) ? room.turnOrder[room.turnIndex] : null,
    currentTurnNpcId: (room.npcs || []).some((n) => n.instanceId === room.turnOrder[room.turnIndex]) ? room.turnOrder[room.turnIndex] : null,
    omenCount: room.omenCount,
    remainingRoomsCount: room.roomDeck.length,
    pendingTile: pendingTileView,
    pendingCombat: room.pendingCombat || null,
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
        statTracks: statsHidden ? null : getPlayerStatTracks(p),
        cardDiceBonus: statsHidden ? null : (p.cardDiceBonus || { speed: 0, might: 0, sanity: 0, knowledge: 0, all: 0 }),
        pendingStatChoice: isMe && Array.isArray(p.pendingStatChoiceQueue) && p.pendingStatChoiceQueue.length > 0 ? p.pendingStatChoiceQueue[0] : null,
        pendingDicePrompt: isMe && Array.isArray(p.pendingDicePromptQueue) && p.pendingDicePromptQueue.length > 0 ? {
          id: p.pendingDicePromptQueue[0].id,
          cardName: p.pendingDicePromptQueue[0].cardName,
          cardIcon: p.pendingDicePromptQueue[0].cardIcon,
          stat: p.pendingDicePromptQueue[0].stat,
          statLabel: p.pendingDicePromptQueue[0].statLabel,
          baseDice: p.pendingDicePromptQueue[0].baseDice,
          cardBonus: p.pendingDicePromptQueue[0].cardBonus,
          dieCount: p.pendingDicePromptQueue[0].dieCount,
          target: p.pendingDicePromptQueue[0].target
        } : null,
        statsHidden,
        isHiddenFromOthers: Boolean(p.hideStats),
        hideStatsLabel: isMe ? (p.hideStatsLabel || '') : '',
        cards: p.cards,
        cardCount: p.cards.length,
        movesLeft: p.movesLeft,
        activeTargetLabel: (isMe && room.phase === 'haunt') ? ((findMatchingTargetAtPlayer(room, p) || {}).label || null) : null,
        sameTileEnemies: isMe ? getSameTileEnemies(room, p) : [],
        usedSpecials: p.usedSpecials || [],
        alive: p.alive,
        infectionStacks: p.infectionStacks || 0,
        convertedToTraitor: Boolean(p.convertedToTraitor),
        pluginActions: (isHaunt && room.haunt && getPlugin(room.haunt.id)) ? getPlugin(room.haunt.id).customActions(room, p) : [],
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
      ffa: Boolean(room.haunt.ffa),
      traitorPlayerId: room.haunt.traitorPlayerId,
      traitorPlayerName: room.haunt.traitorPlayerName,
      triggeredByPlayerName: room.haunt.triggeredByPlayerName,
      triggeredByRoomName: room.haunt.triggeredByRoomName,
      triggeredByOmenName: room.haunt.triggeredByOmenName,
      objectiveConfig: room.haunt.objectiveConfig,
      phaseConfig: room.haunt.phaseConfig || null,
      survivorPhase: room.haunt.survivorPhase || 1,
      survivorPrepDone: room.haunt.survivorPrepDone || 0,
      survivorHasRelic: Boolean(room.haunt.survivorHasRelic),
      survivorPhase2UnlockRound: room.haunt.survivorPhase2UnlockRound || null,
      survivorPhase2Hits: room.haunt.survivorPhase2Hits || 0,
      traitorPhase: room.haunt.traitorPhase || 1,
      traitorPrepDone: room.haunt.traitorPrepDone || 0,
      traitorPhase2UnlockRound: room.haunt.traitorPhase2UnlockRound || null,
      traitorRangedHits: room.haunt.traitorRangedHits || 0,
      traitorKills: room.haunt.traitorKills || 0,
      sPrepThisRound: room.haunt.sPrepThisRound || 0,
      sHitsThisRound: room.haunt.sHitsThisRound || 0,
      tPrepThisRound: room.haunt.tPrepThisRound || 0,
      tHitsThisRound: room.haunt.tHitsThisRound || 0,
      survivorProgress: room.haunt.survivorProgress,
      survivorGoal: room.haunt.survivorGoal,
      traitorProgress: room.haunt.traitorProgress,
      traitorGoal: room.haunt.traitorGoal,
      startRound: room.haunt.startRound,
      roundLimit: room.haunt.roundLimit,
      deadlineRound: room.haunt.deadlineRound,
      winner: room.haunt.winner,
      winReason: room.haunt.winReason,
      specialMechanic: room.haunt.specialMechanic || null,
      specialMechanicLabel: room.haunt.specialMechanicLabel || '',
      specialMechanicDesc: room.haunt.specialMechanicDesc || '',
      mechanicUsedThisRound: Boolean(room.haunt.mechanicUsedRound >= 0 && (room.round - room.haunt.mechanicUsedRound) < ((room.haunt.balanceConfig && room.haunt.balanceConfig.mechCooldown) || 2)),
      pluginModeBadge: (getPlugin(room.haunt.id) || {}).modeBadge || '',
      pluginSummary: (getPlugin(room.haunt.id) || {}).summary || '',
      stepGuide: (room.haunt && room.haunt.stepGuide) || null,
      pluginState: room.hauntState || null,
      mechanicCooldownLeft: (room.haunt.mechanicUsedRound >= 0 && (room.round - room.haunt.mechanicUsedRound) < ((room.haunt.balanceConfig && room.haunt.balanceConfig.mechCooldown) || 2)) ? (((room.haunt.balanceConfig && room.haunt.balanceConfig.mechCooldown) || 2) - (room.round - room.haunt.mechanicUsedRound)) : 0,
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

// v2.4 無叛徒／協力劇本（如遺失米寶大海嘯）由 AI 自動操縱反派 NPC 追擊與干擾目標
function runCoopVillainNpcTurn(room) {
  if (room.phase !== 'haunt' || !room.haunt || !room.haunt.coop) return;
  // v4.0 協力災難本每 2 回合自動生成場地災害（崩塌/毒霧/觸手）
  const reqCd = (room.haunt.balanceConfig && room.haunt.balanceConfig.mechCooldown != null) ? room.haunt.balanceConfig.mechCooldown : 2;
  if (room.haunt.mechanicUsedRound == null || (room.round - room.haunt.mechanicUsedRound) >= reqCd) {
    const aliveList = room.players.filter((p) => p.alive !== false);
    const tileVals = room.tiles ? Object.values(room.tiles) : [];
    const cand = tileVals.find((t) => aliveList.some((p) => p.floor === t.floor && p.x === t.x && p.y === t.y) && !t.collapsed && !t.hasTentacle && !t.cursed) || tileVals.find((t) => !t.collapsed && !t.hasTentacle && !t.cursed);
    if (cand) {
      room.haunt.mechanicUsedRound = room.round;
      const mech = room.haunt.specialMechanic || 'collapseRoom';
      if (mech === 'collapseRoom') { cand.collapsed = true; cand.collapseCracks = 3; addLog(room, `💥 災厄擴散！【${cand.name}】地板突然崩塌！`, 'haunt'); }
      else if (mech === 'spawnTentacle') { cand.hasTentacle = true; addLog(room, `🐙 災厄擴散！【${cand.name}】鑽出蒸氣機械觸手！`, 'haunt'); }
      else { cand.cursed = true; addLog(room, `☠️ 災厄擴散！【${cand.name}】湧出詛咒毒霧！`, 'haunt'); }
    }
  }
  const h = room.haunt;
  const livingSurvs = room.players.filter((p) => p.alive !== false);
  if (livingSurvs.length === 0) return;
  const activeObjs = (h.survivorTargets || []).filter((t) => !t.done).map((t) => ({ ...t, ...getLiveTargetPos(room, t) }));

  for (const npc of (room.npcs || [])) {
    if (npc.hp <= 0) continue;
    const isVillain = npc.owner === 'traitor' || npc.npcId === 'overtime_boss';
    if (!isVillain) continue;

    // 最佳目標選擇：1. 站在未完成目標格上的生存者 2. 離死亡最近的生存者 3. 未完成目標格
    const onObjSurv = livingSurvs.find((s) => activeObjs.some((o) => o.floor === s.floor && o.x === s.x && o.y === s.y));
    const weakestSurv = livingSurvs.slice().sort((a, b) => Math.min(...Object.values(a.statsIndex)) - Math.min(...Object.values(b.statsIndex)))[0];
    const targetPos = onObjSurv
      ? { floor: onObjSurv.floor, x: onObjSurv.x, y: onObjSurv.y, label: onObjSurv.name }
      : weakestSurv
        ? { floor: weakestSurv.floor, x: weakestSurv.x, y: weakestSurv.y, label: weakestSurv.name }
        : (activeObjs[0] ? { floor: activeObjs[0].floor, x: activeObjs[0].x, y: activeObjs[0].y, label: activeObjs[0].label } : null);

    if (!targetPos) continue;
    const spd = Math.max(1, Number(npc.speed) || 3);
    const moveRoll = rollBetrayalDice(spd);
    let steps = Math.max(1, moveRoll.total);
    npc.movesLeft = steps;

    if (npc.floor !== targetPos.floor && steps > 0) {
      npc.floor = targetPos.floor;
      npc.x = 0;
      npc.y = 0;
      steps -= 1;
    }
    while (steps > 0 && (npc.x !== targetPos.x || npc.y !== targetPos.y)) {
      if (npc.x < targetPos.x) npc.x += 1;
      else if (npc.x > targetPos.x) npc.x -= 1;
      else if (npc.y < targetPos.y) npc.y += 1;
      else if (npc.y > targetPos.y) npc.y -= 1;
      steps -= 1;
    }
    npc.movesLeft = steps;
    const tile = findTile(room, npc.floor, npc.x, npc.y);
    addLog(room, `🤖${npc.avatar}${npc.name}（AI 操縱）擲移動骰 ${moveRoll.total} 步，追往「${targetPos.label}」並抵達【${tile ? tile.name : `(${npc.x},${npc.y})`}】！`, 'npc');

    const victim = livingSurvs.find((s) => s.alive !== false && s.floor === npc.floor && s.x === npc.x && s.y === npc.y);
    if (victim) {
      const pool = (npc.npcId === 'ghost_clerk' || npc.npcId === 'overtime_boss') ? 'mental' : 'physical';
      const poolName = pool === 'mental' ? '精神' : '肉體';
      const atkDice = Math.max(1, Math.min(8, Number(npc.might || npc.power) || 3));
      const atkRoll = rollBetrayalDice(atkDice);
      const hit = atkRoll.total >= 4;
      room.lastDice = { playerName: `${npc.avatar}${npc.name}（AI）`, reason: `自動追擊「${victim.name}」（需 ≥ 4）`, ...atkRoll, time: Date.now() };
      if (hit) {
        addLog(room, `💥 ${npc.avatar}${npc.name}（AI）擊中「${victim.name}」（${atkRoll.total} ≥ 4），造成${poolName} -1 刻度傷害！`, 'haunt');
        queueStatChoice(room, victim, pool, -1, `${npc.name} 的自動襲擊`);
        checkHauntWinConditions(room);
      } else {
        addLog(room, `💨 ${npc.avatar}${npc.name}（AI）襲擊「${victim.name}」擲出 ${atkRoll.total}（需 ≥ 4）未命中！`, 'npc');
      }
    }
  }
}

function runSingleVillainNpcTurn(room, npc) {
  if (!npc || npc.hp <= 0) return;
  const h = room.haunt;
  if (!h) return;
  const livingSurvs = room.players.filter((p) => p.alive !== false && p.playerId !== h.traitorPlayerId);
  if (livingSurvs.length === 0) return;
  const activeObjs = (h.survivorTargets || []).filter((t) => !t.done).map((t) => ({ ...t, ...getLiveTargetPos(room, t) }));
  const onObjSurv = livingSurvs.find((s) => activeObjs.some((o) => o.floor === s.floor && o.x === s.x && o.y === s.y));
  const weakestSurv = livingSurvs.slice().sort((a, b) => Math.min(...Object.values(a.statsIndex)) - Math.min(...Object.values(b.statsIndex)))[0];
  const targetPos = onObjSurv
    ? { floor: onObjSurv.floor, x: onObjSurv.x, y: onObjSurv.y, label: onObjSurv.name }
    : weakestSurv
      ? { floor: weakestSurv.floor, x: weakestSurv.x, y: weakestSurv.y, label: weakestSurv.name }
      : (activeObjs[0] ? { floor: activeObjs[0].floor, x: activeObjs[0].x, y: activeObjs[0].y, label: activeObjs[0].label } : null);
  if (!targetPos) return;
  const spd = Math.max(1, Number(npc.speed) || 3);
  const moveRoll = rollBetrayalDice(spd);
  let steps = Math.max(1, moveRoll.total);
  if (npc.floor !== targetPos.floor && steps > 0) {
    npc.floor = targetPos.floor; npc.x = 0; npc.y = 0; steps -= 1;
  }
  while (steps > 0 && (npc.x !== targetPos.x || npc.y !== targetPos.y)) {
    if (npc.x < targetPos.x) npc.x += 1;
    else if (npc.x > targetPos.x) npc.x -= 1;
    else if (npc.y < targetPos.y) npc.y += 1;
    else if (npc.y > targetPos.y) npc.y -= 1;
    steps -= 1;
  }
  npc.movesLeft = steps;
  const tile = findTile(room, npc.floor, npc.x, npc.y);
  addLog(room, `🤖${npc.avatar}${npc.name}（電腦操縱）擲移動骰 ${moveRoll.total} 步，抵達【${tile ? tile.name : `(${npc.x},${npc.y})`}】！`, 'npc');
  const victim = livingSurvs.find((s) => s.alive !== false && s.floor === npc.floor && s.x === npc.x && s.y === npc.y);
  if (victim) {
    const pool = (npc.npcId === 'ghost_clerk' || npc.npcId === 'overtime_boss') ? 'mental' : 'physical';
    const poolName = pool === 'mental' ? '精神' : '肉體';
    const atkDice = Math.max(1, Math.min(8, Number(npc.might || npc.power) || 3));
    const atkRoll = rollBetrayalDice(atkDice);
    const hit = atkRoll.total >= 4;
    room.lastDice = { playerName: `${npc.avatar}${npc.name}`, reason: `追擊「${victim.name}」（需 ≥ 4）`, ...atkRoll, time: Date.now() };
    if (hit) {
      addLog(room, `💥 ${npc.avatar}${npc.name} 擊中「${victim.name}」（${atkRoll.total} ≥ 4），造成${poolName} -1 刻度傷害！`, 'haunt');
      queueStatChoice(room, victim, pool, -1, `${npc.name} 的襲擊`);
      checkHauntWinConditions(room);
    } else {
      addLog(room, `💨 ${npc.avatar}${npc.name} 襲擊「${victim.name}」擲出 ${atkRoll.total}（需 ≥ 4）未命中！`, 'npc');
    }
  }
}

function advanceTurn(room) {
  if (room.pendingTile || room.turnOrder.length === 0) return;
  room.turnAttacks = {};
  const prevRound = room.round;
  let guard = 0;
  do {
    room.turnIndex = (room.turnIndex + 1) % room.turnOrder.length;
    if (room.turnIndex === 0) room.round += 1;
    const candId = room.turnOrder[room.turnIndex];
    const cand = room.players.find((p) => p.playerId === candId);
    if (cand && cand.alive !== false) break;
    const candNpc = (room.npcs || []).find((n) => n.instanceId === candId);
    if (candNpc && candNpc.hp > 0) break;
    guard++;
  } while (guard <= room.turnOrder.length);

  if (room.round > prevRound && room.phase === 'haunt' && room.haunt) {
    const h = room.haunt;
    h.sPrepThisRound = 0;
    h.sHitsThisRound = 0;
    h.tPrepThisRound = 0;
    h.tHitsThisRound = 0;
    (room.npcs || []).forEach((n) => { n.movesLeft = null; });
    if (h.coop) runCoopVillainNpcTurn(room);
    if (h.survivorPhase === 1 && h.survivorPhase2UnlockRound !== null && room.round >= h.survivorPhase2UnlockRound) {
      h.survivorPhase = 2;
      addLog(room, `⚡【階段轉換】生存者正式進入階段②！可使用「${h.phaseConfig ? h.phaseConfig.survivor.relicName : '聖物'}」進行反擊！`, 'haunt');
    }
    if (!h.coop && h.traitorPhase === 1 && h.traitorPhase2UnlockRound !== null && room.round >= h.traitorPhase2UnlockRound) {
      h.traitorPhase = 2;
      addLog(room, `🔥【階段轉換】叛徒正式進入階段②！已解鎖遠距詛咒攻擊！`, 'haunt');
    }
  }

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
  const nextId = room.turnOrder[room.turnIndex];
  const nextPlayer = room.players.find((p) => p.playerId === nextId);
  const nextNpc = (room.npcs || []).find((n) => n.instanceId === nextId);
  if (nextPlayer) {
    nextPlayer.movesLeft = null;
    addLog(room, `⏭ 進入第 ${room.round} 輪，輪到「${nextPlayer.name}」行動（請先擲移動骰）。`, 'turn');
  } else if (nextNpc) {
    nextNpc.movesLeft = null;
    addLog(room, `⏭ 進入第 ${room.round} 輪，輪到反派 NPC「${nextNpc.avatar}${nextNpc.name}」行動（請叛徒在「次要人物」分頁擲骰操控或由電腦自動操縱）。`, 'npc');
  }
  broadcastRoom(room);
  scheduleBotTurn(room);
}

function scheduleBotTurn(room) {
  if (room.phase !== 'explore' && room.phase !== 'haunt') return;
  if (room.botTimer) {
    clearTimeout(room.botTimer);
    room.botTimer = null;
  }
  const activeId = room.turnOrder[room.turnIndex];
  const activeNpc = (room.npcs || []).find((n) => n.instanceId === activeId);
  const traitor = room.haunt ? room.players.find((p) => p.playerId === room.haunt.traitorPlayerId) : null;
  if (activeNpc) {
    if (!traitor || !traitor.isBot) return;
    room.botTimer = setTimeout(() => {
      room.botTimer = null;
      try {
        if (room.phase !== 'haunt') return;
        const npc = (room.npcs || []).find((n) => n.instanceId === room.turnOrder[room.turnIndex]);
        if (npc && npc.hp > 0) runSingleVillainNpcTurn(room, npc);
        if (room.phase === 'haunt') advanceTurn(room);
      } catch (err) {
        console.error('[BotNpcTurn Error]', err);
        advanceTurn(room);
      }
    }, 650);
    return;
  }

  const active = room.players.find((p) => p.playerId === activeId);
  if (!active || !active.isBot) return;

  room.botTimer = setTimeout(() => {
    room.botTimer = null;
    try {
      if (room.phase !== 'explore' && room.phase !== 'haunt') return;
      const p = room.players.find((x) => x.playerId === room.turnOrder[room.turnIndex]);
      if (!p || !p.isBot) return;
      if (p.alive === false) {
        advanceTurn(room);
        return;
      }

      // 0. 作祟階段：安全檢查每輪上限，避免失敗後重複迴圈卡死
      if (room.phase === 'haunt' && room.haunt && p.lastHauntActionRound !== room.round) {
        const h = room.haunt;
        const pc = h.phaseConfig;
        const isTraitorBot = !h.coop && !h.ffa && h.traitorPlayerId === p.playerId;

        if (h.ffa && pc) {
          const others = room.players.filter((x) => x.playerId !== p.playerId && x.alive !== false);
          if (others.length > 0) {
            const target = others.sort((a, b) => Math.min(...Object.values(a.statsIndex)) - Math.min(...Object.values(b.statsIndex)))[0];
            const res = executeFfaAttack(room, p, target.playerId);
            if (!res || !res.ok) p.lastHauntActionRound = room.round;
            broadcastRoom(room);
            if (room.phase === 'haunt') scheduleBotTurn(room);
            return;
          }
        }

        const canPhase2 = pc && (
          (isTraitorBot && h.traitorPhase === 2 && (h.tHitsThisRound || 0) < (pc.traitor ? pc.traitor.attackPerRoundCap : 0)) ||
          (!isTraitorBot && h.survivorPhase === 2 && (h.sHitsThisRound || 0) < pc.survivor.phase2PerRoundCap)
        );
        if (canPhase2) {
          const res = executeHauntObjective(room, p);
          if (!res || !res.ok) p.lastHauntActionRound = room.round;
          broadcastRoom(room);
          if (room.phase === 'haunt') scheduleBotTurn(room);
          return;
        }

        const canPhase1 = !pc || (
          isTraitorBot
            ? (h.traitorPhase === 1 && (h.tPrepThisRound || 0) < (pc.traitor ? pc.traitor.prepPerRoundCap : 1))
            : (h.survivorPhase === 1 && (h.sPrepThisRound || 0) < pc.survivor.prepPerRoundCap)
        );
        if (canPhase1) {
          const hitTarget = findMatchingTargetAtPlayer(room, p);
          if (hitTarget) {
            const res = executeHauntObjective(room, p);
            if (!res || !res.ok) p.lastHauntActionRound = room.round;
            broadcastRoom(room);
            if (room.phase === 'haunt') scheduleBotTurn(room);
            return;
          }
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
    } catch (err) {
      console.error('[BotTurn Error]', err);
      advanceTurn(room);
    }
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
    scheduleBotTurn(ctx.room);
  });


  socket.on('combat:initiate', ({ targetId, targetKind, combatType }, cb) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx || ctx.room.phase !== 'haunt' || !ctx.room.haunt) {
      if (cb) cb({ ok: false, error: '目前不是作祟階段，無法發起對抗戰鬥。' });
      return;
    }
    const { room, player } = ctx;
    if (room.pendingCombat) {
      if (cb) cb({ ok: false, error: '場上已有一場戰鬥進行中！' });
      return;
    }
    room.turnAttacks = room.turnAttacks || {};
    if ((room.turnAttacks[player.playerId] || 0) >= 1) {
      if (cb) cb({ ok: false, error: '你這一回合已經發起過一次戰鬥了！' });
      return;
    }
    const attActor = getCombatActor(room, player.playerId, 'player');
    const defActor = getCombatActor(room, targetId, targetKind || 'player');
    if (!attActor || !defActor) {
      if (cb) cb({ ok: false, error: '找不到有效的戰鬥目標。' });
      return;
    }
    if (attActor.floor !== defActor.floor || attActor.x !== defActor.x || attActor.y !== defActor.y) {
      if (cb) cb({ ok: false, error: '必須與目標站在同一格才能直接發起戰鬥！' });
      return;
    }
    if (!isCombatHostile(room, attActor.id, defActor.id)) {
      if (cb) cb({ ok: false, error: '無法攻擊友方隊友！' });
      return;
    }

    const type = combatType === 'mental' ? 'mental' : 'physical';
    const stat = type === 'mental' ? 'sanity' : 'might';
    const pool = type === 'mental' ? 'mental' : 'physical';
    const typeLabel = type === 'mental' ? '精神攻擊' : '力量戰鬥';
    const attDice = getActorCombatDice(room, attActor, stat);
    const attRoll = rollBetrayalDice(attDice);

    room.turnAttacks[player.playerId] = (room.turnAttacks[player.playerId] || 0) + 1;
    room.lastDice = { playerName: attActor.name, reason: `【${typeLabel} → ${defActor.name}】攻方（${attDice} 顆）`, ...attRoll, time: Date.now() };
    addLog(room, `⚔️「${attActor.name}」向「${defActor.name}」發起【${typeLabel}】，擲出 [${attRoll.results.join(', ')}] ＝ ${attRoll.total} 點！`, 'haunt');

    room.pendingCombat = {
      id: `cb_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      combatType: type,
      typeLabel,
      stat,
      pool,
      phase: 'awaiting_defender_roll',
      attacker: { kind: attActor.kind, id: attActor.id, name: attActor.name, dice: attDice, results: attRoll.results, total: attRoll.total, isBot: attActor.isBot },
      defender: { kind: defActor.kind, id: defActor.id, name: defActor.name, dice: getActorCombatDice(room, defActor, stat), results: null, total: null, isBot: defActor.isBot }
    };

    if (cb) cb({ ok: true });
    broadcastRoom(room);

    // 若守方為電腦或 NPC，自動延遲擲防禦骰並結算
    if (defActor.isBot) {
      const combatId = room.pendingCombat.id;
      setTimeout(() => {
        if (!room.pendingCombat || room.pendingCombat.id !== combatId) return;
        const dRoll = rollBetrayalDice(room.pendingCombat.defender.dice);
        room.pendingCombat.defender.results = dRoll.results;
        room.pendingCombat.defender.total = dRoll.total;
        room.lastDice = { playerName: defActor.name, reason: `【${typeLabel}防禦】守方（${room.pendingCombat.defender.dice} 顆）`, ...dRoll, time: Date.now() };
        addLog(room, `🛡️「${defActor.name}」防禦擲出 [${dRoll.results.join(', ')}] ＝ ${dRoll.total} 點！`, 'dice');
        resolvePendingCombat(room);
        broadcastRoom(room);
      }, 650);
    }
  });

  socket.on('combat:rollDefender', ({ combatId }, cb) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx) return;
    const { room, player } = ctx;
    const c = room.pendingCombat;
    if (!c || (combatId && c.id !== combatId) || c.phase !== 'awaiting_defender_roll') {
      if (cb) cb({ ok: false, error: '目前沒有待防禦的戰鬥。' });
      return;
    }
    if (c.defender.kind === 'player' && c.defender.id !== player.playerId) {
      if (cb) cb({ ok: false, error: '只有被攻擊的守方可以擲防禦骰！' });
      return;
    }
    const dRoll = rollBetrayalDice(c.defender.dice);
    c.defender.results = dRoll.results;
    c.defender.total = dRoll.total;
    room.lastDice = { playerName: c.defender.name, reason: `【${c.typeLabel}防禦】守方（${c.defender.dice} 顆）`, ...dRoll, time: Date.now() };
    addLog(room, `🛡️「${c.defender.name}」親自防禦擲出 [${dRoll.results.join(', ')}] ＝ ${dRoll.total} 點！`, 'dice');
    resolvePendingCombat(room);
    if (cb) cb({ ok: true });
    broadcastRoom(room);
  });

  socket.on('haunt:attemptObjective', (_payload, cb) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx) return;
    const { room, player } = ctx;
    const res = executeHauntObjective(room, player);
    if (cb) cb(res);
    if (res.ok) broadcastRoom(room);
  });

  socket.on('haunt:rangedAttack', ({ targetPlayerId }, cb) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx) return;
    const { room, player } = ctx;
    const res = executeTraitorRangedAttack(room, player, targetPlayerId);
    if (cb) cb(res);
    if (res.ok) broadcastRoom(room);
  });

  socket.on('game:resolveStatChoice', ({ choiceId, allocations }, cb) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx) return;
    const { room, player } = ctx;
    ensurePlayerV2Fields(player);
    const cur = player.pendingStatChoiceQueue[0];
    if (!cur || (choiceId && cur.id !== choiceId)) {
      if (cb) cb({ ok: false, error: '目前沒有待分配的能力調整。' });
      return;
    }
    const allowed = cur.stats;
    let total = 0;
    const clean = {};
    for (const stName of allowed) {
      const n = Math.max(0, Math.trunc(Number(allocations && allocations[stName]) || 0));
      clean[stName] = n;
      total += n;
    }
    if (total !== cur.remaining) {
      if (cb) cb({ ok: false, error: `請恰好分配 ${cur.remaining} 刻度。` });
      return;
    }
    player.pendingStatChoiceQueue.shift();
    for (const stName of allowed) {
      if (clean[stName] > 0) {
        adjustPlayerStat(room, player, stName, cur.sign * clean[stName], `【${cur.label}】自選分配`);
      }
    }
    if (cb) cb({ ok: true });
    broadcastRoom(room);
  });

  socket.on('haunt:useMechanic', ({ tileKey, targetPlayerId }, cb) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx || ctx.room.phase !== 'haunt' || !ctx.room.haunt) {
      if (cb) cb({ ok: false, error: '目前尚未進入劇本階段。' });
      return;
    }
    const { room, player } = ctx;
    const h = room.haunt;
    if (h.coop) {
      if (cb) cb({ ok: false, error: '合作危機劇本由系統自動觸發災害機制！' });
      return;
    }
    if (!h.ffa && h.traitorPlayerId !== player.playerId) {
      if (cb) cb({ ok: false, error: '只有叛徒（或大亂鬥玩家）可以主動施放劇本專屬機制！' });
      return;
    }
    const reqCd = (h.balanceConfig && h.balanceConfig.mechCooldown != null) ? h.balanceConfig.mechCooldown : 2;
    if (h.mechanicUsedRound >= 0 && (room.round - h.mechanicUsedRound) < reqCd) {
      const waitR = reqCd - (room.round - h.mechanicUsedRound);
      if (cb) cb({ ok: false, error: `劇本專屬機制冷卻中，還需等待 ${waitR} 回合！` });
      return;
    }
    const mech = h.specialMechanic || 'spawnTentacle';
    const livingSurvs = room.players.filter((p) => p.alive !== false && p.playerId !== player.playerId);
    const allTiles = room.tiles ? (Array.isArray(room.tiles) ? room.tiles : Object.values(room.tiles)) : [];
    const pickTile = () => {
      if (tileKey && room.tiles && room.tiles[tileKey]) return room.tiles[tileKey];
      const bySurv = livingSurvs[0];
      if (bySurv) {
        const t = allTiles.find((x) => x.floor === bySurv.floor && x.x === bySurv.x && x.y === bySurv.y);
        if (t) return t;
      }
      return allTiles.find((x) => x.floor === player.floor && x.x === player.x && x.y === player.y) || allTiles[0];
    };
    const t = pickTile();
    let msg = '';
    if (mech === 'collapseRoom' && t) {
      t.collapsed = true;
      t.collapseCracks = 3;
      msg = `💥「${player.name}」發動【房間崩塌】！${t.name || '此房間'} 地板龜裂崩落，進出須小心肉體受傷！`;
    } else if (mech === 'spawnTentacle' && t) {
      t.hasTentacle = true;
      msg = `🐙「${player.name}」發動【長出觸手】！${t.name || '此房間'} 鑽出蒸氣機械觸手，纏住經過的生存者！`;
    } else if (mech === 'curseRoom' && t) {
      t.cursed = true;
      msg = `☠️「${player.name}」發動【詛咒毒霧】！${t.name || '此房間'} 籠罩紫黑毒霧，停留結束回合將扣除 1 精神！`;
    } else if (mech === 'lockExit' && t) {
      t.lockedExit = true;
      msg = `🔒「${player.name}」發動【封鎖出口】！${t.name || '此房間'} 的門栓被黃銅鎖死，進出將受阻延！`;
    } else if (mech === 'spreadInfection') {
      const target = livingSurvs.find((p) => p.playerId === targetPlayerId) || livingSurvs[0];
      if (target) {
        target.infectionStacks = Math.min(4, (target.infectionStacks || 0) + 1);
        msg = `🦠「${player.name}」發動【感染同化】！${target.name} 感染層數升至 ${target.infectionStacks}/4（檢定骰數 -${Math.min(3, target.infectionStacks)}）！`;
        if (target.infectionStacks >= 4) {
          applyTrackDelta(target, 'sanity', -1);
          applyTrackDelta(target, 'might', -1);
          target.infectionStacks = 2;
          msg += ` ⚠️ 感染爆發！${target.name} 肉體與精神各 -1！`;
        }
      }
    }
    h.mechanicUsedRound = room.round;
    if (msg) addLog(room, msg, 'haunt');
    checkHauntWin(room);
    broadcastRoom(room);
    if (cb) cb({ ok: true, message: msg });
  });

  // v3.6 生存者淨化毒霧 / 斬斷觸手 / 破鎖 / 加固地板 / 治療感染
  socket.on('haunt:clearHazard', (_payload, cb) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx || ctx.room.phase !== 'haunt' || !ctx.room.haunt) {
      if (cb) cb({ ok: false, error: '目前尚未進入劇本階段。' });
      return;
    }
    const { room, player } = ctx;
    if (player.alive === false) {
      if (cb) cb({ ok: false, error: '陣亡玩家無法執行淨化／拆除行動。' });
      return;
    }
    if (!room.haunt.coop && !room.haunt.ffa && room.haunt.traitorPlayerId === player.playerId) {
      if (cb) cb({ ok: false, error: '叛徒無法拆除自己場上的災害！' });
      return;
    }
    const tileKey = `${player.floor}:${player.x},${player.y}`;
    const tile = room.tiles ? room.tiles[tileKey] : null;
    if (!tile && !(player.infectionStacks > 0)) {
      if (cb) cb({ ok: false, error: '目前格子沒有可淨化或拆除的災害。' });
      return;
    }

    let actionName = '';
    let checkStat = 'knowledge';
    let targetVal = 3;
    let clearFn = null;

    if (tile && tile.hasTentacle) {
      actionName = '斬斷蒸氣觸手';
      checkStat = 'might';
      targetVal = 3;
      clearFn = () => { tile.hasTentacle = false; };
    } else if (tile && tile.cursed) {
      actionName = '淨化詛咒毒霧';
      checkStat = 'sanity';
      targetVal = 3;
      clearFn = () => { tile.cursed = false; };
    } else if (tile && tile.lockedExit) {
      actionName = '破壞封鎖門鎖';
      checkStat = 'might';
      targetVal = 3;
      clearFn = () => { tile.lockedExit = false; };
    } else if (tile && tile.collapsed) {
      actionName = '加固崩塌地板';
      checkStat = 'knowledge';
      targetVal = 4;
      clearFn = () => { tile.collapsed = false; tile.collapseCracks = 0; };
    } else if (player.infectionStacks > 0) {
      actionName = '淨化身上感染';
      checkStat = 'sanity';
      targetVal = 3;
      clearFn = () => { player.infectionStacks = Math.max(0, player.infectionStacks - 2); };
    } else {
      if (cb) cb({ ok: false, error: '目前所在房間沒有需要處理的災害或感染！' });
      return;
    }

    const statLabels = { speed: '速度', might: '力量', sanity: '理智', knowledge: '知識' };
    if (room.haunt.balanceConfig && room.haunt.balanceConfig.hazardClearDC) {
      targetVal = room.haunt.balanceConfig.hazardClearDC;
    }
    const hasP2Here = player.characterId === 'p2' || room.players.some((o) => o.alive !== false && o.characterId === 'p2' && o.floor === player.floor && o.x === player.x && o.y === player.y);
    const p2Bonus = hasP2Here ? 1 : 0;
    const diceCount = Math.max(1, getEffectiveStatValue(player, checkStat) + p2Bonus);
    const roll = rollBetrayalDice(diceCount);
    const passed = roll.total >= targetVal;
    room.lastDice = {
      playerName: player.name,
      reason: `【${actionName}】${statLabels[checkStat]}檢定（需 ≥ ${targetVal}）`,
      ...roll,
      time: Date.now()
    };
    let msg = '';
    if (passed) {
      clearFn();
      msg = `✨「${player.name}」成功【${actionName}】（${roll.total} ≥ ${targetVal}），危機已解除！`;
    } else {
      msg = `⚠️「${player.name}」嘗試【${actionName}】失敗（${roll.total} < ${targetVal}），災害依然存在。`;
    }
    addLog(room, msg, passed ? 'stat' : 'dice');
    broadcastRoom(room);
    if (cb) cb({ ok: true, passed, message: msg });
  });

  // v4.0 旗艦專屬劇本 Plugin 動作處理
  socket.on('plugin:action', ({ actionId }, cb) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx || ctx.room.phase !== 'haunt' || !ctx.room.haunt) {
      if (cb) cb({ ok: false, error: '目前不在劇本階段。' });
      return;
    }
    const { room, player } = ctx;
    const pl = getPlugin(room.haunt.id);
    if (!pl) {
      if (cb) cb({ ok: false, error: '此劇本沒有專屬外掛動作。' });
      return;
    }
    const res = pl.onAction(room, player, actionId);
    if (res && res.message) addLog(room, res.message, 'haunt');
    const winRes = pl.checkWin(room);
    if (winRes) {
      room.phase = 'ended';
      room.haunt.winner = winRes.winner;
      room.haunt.winReason = winRes.reason;
      addLog(room, `🏁 劇本結束：${winRes.reason}`, 'haunt');
    }
    broadcastRoom(room);
    if (cb) cb(res || { ok: true });
  });

  // v5.0 逼朋友開麥互動：嘲諷挑釁 (p2p:taunt) 與 協作助拳 (p2p:assist)
  socket.on('p2p:taunt', (_payload, cb) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx || ctx.room.phase !== 'haunt') return cb && cb({ ok: false, error: '目前不在劇本階段。' });
    const { room, player } = ctx;
    if (player.lastTauntRound === room.round) return cb && cb({ ok: false, error: '本回合已經嘲諷過了！' });
    const foes = room.players.filter((o) => o.alive !== false && o.playerId !== player.playerId && o.floor === player.floor);
    if (!foes.length) return cb && cb({ ok: false, error: '同一樓層沒有其他玩家可挑釁！' });
    const target = foes[0];
    player.lastTauntRound = room.round;
    applyTrackDelta(target, 'sanity', -1);
    const msg = `🗣️【全場挑釁！】「${player.name}」拍桌怒嗆「${target.name}」：敢不敢過來單挑？！（${target.name} 士氣動搖，精神 -1）`;
    addLog(room, msg, 'haunt');
    checkHauntWin(room);
    broadcastRoom(room);
    if (cb) cb({ ok: true, message: msg });
  });

  socket.on('p2p:assist', (_payload, cb) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx || ctx.room.phase !== 'haunt') return cb && cb({ ok: false, error: '目前不在劇本階段。' });
    const { room, player } = ctx;
    if (player.lastAssistRound === room.round) return cb && cb({ ok: false, error: '本回合已經助拳過了！' });
    const allies = room.players.filter((o) => o.alive !== false && o.playerId !== player.playerId && o.floor === player.floor);
    if (!allies.length) return cb && cb({ ok: false, error: '同一樓層沒有隊友可助拳！' });
    const ally = allies[0];
    player.lastAssistRound = room.round;
    ally.cardDiceBonus = ally.cardDiceBonus || { speed: 0, might: 0, sanity: 0, knowledge: 0, all: 0 };
    ally.cardDiceBonus.all = Math.min(4, (ally.cardDiceBonus.all || 0) + 1);
    const msg = `🤝【協作助拳！】「${player.name}」替「${ally.name}」吶喊打氣！${ally.name} 獲得全檢定 +1 骰！`;
    addLog(room, msg, 'stat');
    broadcastRoom(room);
    if (cb) cb({ ok: true, message: msg });
  });

  socket.on('game:endTurn', (_payload, cb) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx || (ctx.room.phase !== 'explore' && ctx.room.phase !== 'haunt')) return;
    const activeId = ctx.room.turnOrder[ctx.room.turnIndex];
    const activeNpc = (ctx.room.npcs || []).find((n) => n.instanceId === activeId);
    const isMyNpcTurn = Boolean(activeNpc && activeNpc.owner === 'traitor' && ctx.room.haunt && ctx.room.haunt.traitorPlayerId === ctx.player.playerId);
    if (activeId !== ctx.player.playerId && !isMyNpcTurn) {
      if (cb) cb({ ok: false, error: '目前不是你的回合，只能結束自己（或你操控的 NPC）的回合！' });
      return;
    }
    // v3.5 毒霧／詛咒房回合結束扣精神
    if (ctx.room.phase === 'haunt' && ctx.player.alive !== false && (!ctx.room.haunt || ctx.room.haunt.traitorPlayerId !== ctx.player.playerId)) {
      const curTileKey = `${ctx.player.floor}:${ctx.player.x},${ctx.player.y}`;
      const curTile = ctx.room.tiles ? ctx.room.tiles[curTileKey] : null;
      if (curTile && curTile.cursed && ctx.player.lastCursedRound !== ctx.room.round) {
        ctx.player.lastCursedRound = ctx.room.round;
        if (ctx.player.characterId === 'p3') {
          addLog(ctx.room, `🔮「${ctx.player.name}」發動【通靈洞察】，完全抵禦詛咒毒霧房【${curTile.name}】的精神傷害！`, 'stat');
        } else {
          applyTrackDelta(ctx.player, 'sanity', -1);
          addLog(ctx.room, `☠️「${ctx.player.name}」停留在詛咒毒霧房【${curTile.name}】，結束回合時精神 -1！`, 'haunt');
        }
        checkHauntWin(ctx.room);
      }
    }
    if (cb) cb({ ok: true });
    advanceTurn(ctx.room);
  });

  socket.on('game:resolveDicePrompt', ({ promptId }, cb) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx) return;
    const { room, player } = ctx;
    ensurePlayerV2Fields(player);
    const dp = player.pendingDicePromptQueue[0];
    if (!dp || (promptId && dp.id !== promptId)) {
      if (cb) cb({ ok: false, error: '目前沒有待擲骰的檢定。' });
      return;
    }
    player.pendingDicePromptQueue.shift();
    const roll = rollBetrayalDice(dp.dieCount);
    const passed = roll.total >= dp.target;
    const message = passed ? dp.passText : dp.failText;
    const statLabels = { speed: '速度', might: '力量', sanity: '理智', knowledge: '知識' };
    room.lastDice = {
      playerName: player.name,
      reason: `【${dp.cardName}】${dp.statLabel}檢定（需 ≥ ${dp.target}）`,
      ...roll,
      time: Date.now()
    };
    addLog(
      room,
      `🎲「${player.name}」親自擲骰進行【${dp.cardName}】${dp.statLabel}檢定（${dp.dieCount} 顆，需 ≥ ${dp.target}）：[${roll.results.join(', ')}] ＝ ${roll.total} → ${passed ? '成功' : '失敗'}！${message}`,
      'dice'
    );
    const list = passed ? dp.onPass : dp.onFail;
    if (Array.isArray(list)) {
      for (const eff of list) {
        if (!eff) continue;
        if (eff.kind === 'diceBonus' && eff.stat && Number(eff.delta)) {
          const d = Math.max(-2, Math.min(2, Number(eff.delta)));
          const key = ['speed', 'might', 'sanity', 'knowledge', 'all'].includes(eff.stat) ? eff.stat : 'all';
          player.cardDiceBonus[key] = Math.max(-3, Math.min(4, (player.cardDiceBonus[key] || 0) + d));
          addLog(room, `🎲「${player.name}」獲得檢定骰數加成：${key === 'all' ? '全檢定' : statLabels[key]} ${d > 0 ? '+' : ''}${d} 骰。`, 'stat');
        } else if (eff.kind === 'choice' && (eff.pool === 'physical' || eff.pool === 'mental') && Number(eff.delta)) {
          const d = Math.max(-3, Math.min(3, Number(eff.delta)));
          queueStatChoice(room, player, eff.pool, d, eff.label || dp.cardName);
        } else if (eff.stat && ['speed', 'might', 'sanity', 'knowledge'].includes(eff.stat) && Number(eff.delta)) {
          adjustPlayerStat(room, player, eff.stat, Math.max(-2, Math.min(2, Number(eff.delta))), `【${dp.cardName}】${passed ? '檢定成功' : '檢定失敗'}`);
        }
      }
    }
    const rollResult = {
      cardName: dp.cardName,
      statLabel: dp.statLabel,
      target: dp.target,
      count: roll.count,
      results: roll.results,
      total: roll.total,
      passed,
      message
    };
    if (cb) cb({ ok: true, rollResult });
    broadcastRoom(room);
  });

  socket.on('npc:rollMove', ({ instanceId }, cb) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx || ctx.room.phase !== 'haunt') return;
    const { room, player } = ctx;
    const npc = room.npcs.find((n) => n.instanceId === instanceId);
    if (!npc) return;
    const isTraitor = room.haunt && room.haunt.traitorPlayerId === player.playerId;
    if (npc.owner === 'traitor' && !isTraitor && player.playerId !== room.hostPlayerId) {
      if (cb) cb({ ok: false, error: '只有叛徒或房主可以擲這個 NPC 的移動骰。' });
      return;
    }
    const spd = Math.max(1, Number(npc.speed) || 3);
    const res = rollBetrayalDice(spd);
    npc.movesLeft = Math.max(1, res.total);
    room.lastDice = { playerName: `${npc.avatar}${npc.name}`, reason: `NPC 移動骰（速度 ${spd} 顆 → ${npc.movesLeft} 步）`, ...res, time: Date.now() };
    addLog(room, `🎲「${player.name}」為 ${npc.avatar}${npc.name} 擲移動骰（速度 ${spd} 顆）＝ ${res.total} → 可移動 ${npc.movesLeft} 步！`, 'npc');
    if (cb) cb({ ok: true, movesLeft: npc.movesLeft, total: res.total });
    broadcastRoom(room);
  });

  socket.on('npc:move', ({ instanceId, dx, dy, floor }, cb) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx || ctx.room.phase !== 'haunt') return;
    const { room, player } = ctx;
    const npc = room.npcs.find((n) => n.instanceId === instanceId);
    if (!npc) return;
    const isTraitor = room.haunt && room.haunt.traitorPlayerId === player.playerId;
    if (npc.owner === 'traitor' && !isTraitor && player.playerId !== room.hostPlayerId) return;
    if (npc.owner === 'traitor' && npc.movesLeft !== null && npc.movesLeft <= 0) {
      if (cb) cb({ ok: false, error: `${npc.name} 本輪步數已用完，請等下一輪！` });
      return;
    }
    if (npc.owner === 'traitor' && npc.movesLeft === null) {
      const spd = Math.max(1, Number(npc.speed) || 3);
      const res = rollBetrayalDice(spd);
      npc.movesLeft = Math.max(1, res.total);
      addLog(room, `🎲 ${npc.avatar}${npc.name} 自動擲移動骰（速度 ${spd} 顆）＝ ${npc.movesLeft} 步！`, 'npc');
    }
    if (floor && ['upper', 'ground', 'basement'].includes(floor)) {
      npc.floor = floor;
      npc.x = 0;
      npc.y = 0;
    } else {
      npc.x = Math.max(-3, Math.min(3, npc.x + Math.max(-1, Math.min(1, Number(dx) || 0))));
      npc.y = Math.max(-3, Math.min(3, npc.y + Math.max(-1, Math.min(1, Number(dy) || 0))));
    }
    if (npc.owner === 'traitor' && npc.movesLeft !== null) npc.movesLeft = Math.max(0, npc.movesLeft - 1);
    const tile = findTile(room, npc.floor, npc.x, npc.y);
    addLog(room, `${npc.avatar} ${npc.name} 移動到了${tile ? `【${tile.icon} ${tile.name}】` : `(${npc.x},${npc.y})`}${npc.owner === 'traitor' ? `（剩餘 ${npc.movesLeft} 步）` : ''}。`, 'npc');
    if (cb) cb({ ok: true });
    broadcastRoom(room);
  });

  socket.on('npc:attack', ({ instanceId }, cb) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx || ctx.room.phase !== 'haunt') return;
    const { room, player } = ctx;
    const npc = room.npcs.find((n) => n.instanceId === instanceId);
    if (!npc) return;
    const isTraitor = room.haunt && room.haunt.traitorPlayerId === player.playerId;
    if (npc.owner === 'traitor' && !isTraitor && player.playerId !== room.hostPlayerId) return;
    if (npc.lastAttackRound === room.round) {
      if (cb) cb({ ok: false, error: `${npc.name} 本輪已經攻擊過了！` });
      return;
    }
    const target = room.players.find((p) => p.alive !== false && p.playerId !== room.haunt.traitorPlayerId && p.floor === npc.floor && p.x === npc.x && p.y === npc.y);
    if (!target) {
      if (cb) cb({ ok: false, error: `${npc.name} 目前所在格子沒有可攻擊的生存者！` });
      return;
    }
    npc.lastAttackRound = room.round;
    const atkDice = Math.max(1, Math.min(8, Number(npc.might || npc.power) || 3));
    const roll = rollBetrayalDice(atkDice);
    const passed = roll.total >= 4;
    room.lastDice = { playerName: `${npc.avatar}${npc.name}`, reason: `NPC 攻擊「${target.name}」（力量 ${atkDice} 顆，需 ≥ 4）`, ...roll, time: Date.now() };
    if (passed) {
      addLog(room, `💥 ${npc.avatar}${npc.name} 攻擊「${target.name}」命中（${roll.total} ≥ 4），造成肉體 -1 刻度！`, 'haunt');
      queueStatChoice(room, target, 'physical', -1, `${npc.name} 的攻擊`);
      checkHauntWinConditions(room);
    } else {
      addLog(room, `💨 ${npc.avatar}${npc.name} 攻擊「${target.name}」擲出 ${roll.total}（需 ≥ 4）未命中！`, 'npc');
    }
    if (cb) cb({ ok: true, passed });
    broadcastRoom(room);
  });

  socket.on('haunt:ffaAttack', ({ targetPlayerId }, cb) => {
    const ctx = findPlayerContext(socket.id);
    if (!ctx) return;
    const { room, player } = ctx;
    const res = executeFfaAttack(room, player, targetPlayerId);
    if (cb) cb(res);
    if (res.ok) broadcastRoom(room);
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
