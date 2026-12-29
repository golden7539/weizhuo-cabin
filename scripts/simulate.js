/**
 * 圍桌小屋 headless 平衡模擬腳本
 * - 完整運行全部 50 個劇本（haunt_1 ~ haunt_50），每個劇本至少完整跑 2 場（共 100 場模擬）
 * - 統計探索階段：作祟觸發平均回合、預兆數、地下室發現率、卡牌平均能力偏移、屬性歸零風險
 */
const CHARACTERS = require('../data/characters');
const NPC_DEFS = require('../data/npcs');
const { STARTING_ROOMS, ROOM_DECK } = require('../data/rooms');
const CARDS = require('../data/cards');
const HAUNTS = require('../data/haunts');

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function rollDice(n) {
  const faces = [0, 0, 1, 1, 2, 2];
  let total = 0;
  const count = Math.max(1, Math.min(8, n));
  for (let i = 0; i < count; i++) total += faces[Math.floor(Math.random() * faces.length)];
  return total;
}

function rotateDoorsCW(doors, steps = 1) {
  let d = { N: !!doors.N, E: !!doors.E, S: !!doors.S, W: !!doors.W };
  const s = ((steps % 4) + 4) % 4;
  for (let i = 0; i < s; i++) d = { N: d.W, E: d.N, S: d.E, W: d.S };
  return d;
}

const DIRS = {
  N: { dx: 0, dy: -1, opp: 'S' },
  E: { dx: 1, dy: 0, opp: 'W' },
  S: { dx: 0, dy: 1, opp: 'N' },
  W: { dx: -1, dy: 0, opp: 'E' }
};

function runSingleSimulation(forcedHaunt) {
  // 4~6 位隨機混合玩家模擬
  const playerCount = 4 + Math.floor(Math.random() * 3);
  const chars = shuffle(CHARACTERS).slice(0, playerCount);
  const players = chars.map((ch, i) => {
    const variant = Math.random() < 0.5 ? 'A' : 'B';
    const st = ch.variants[variant].stats;
    return {
      id: `p_${i}`,
      char: ch,
      variant,
      statsIndex: {
        speed: st.speed.start,
        might: st.might.start,
        sanity: st.sanity.start,
        knowledge: st.knowledge.start
      },
      floor: 'ground',
      x: 0,
      y: 0,
      hideStats: false
    };
  });

  const tiles = STARTING_ROOMS.map((t) => ({ ...t, doors: { ...t.doors }, triggered: true }));
  const roomDeck = shuffle(ROOM_DECK);
  const decks = {
    event: shuffle(CARDS.event),
    item: shuffle(CARDS.item),
    omen: shuffle(CARDS.omen)
  };

  let omenCount = 0;
  let foundBasementAccess = false;
  let hauntTriggeredRound = null;
  let statZeroHits = 0;
  let cardsDrawn = { event: 0, item: 0, omen: 0 };

  function getStatVal(p, stat) {
    return p.char.variants[p.variant].stats[stat].track[p.statsIndex[stat]];
  }

  function applyCard(p, type) {
    if (decks[type].length === 0) decks[type] = shuffle(CARDS[type]);
    const card = decks[type].pop();
    cardsDrawn[type]++;
    if (Array.isArray(card.autoEffect)) {
      for (const eff of card.autoEffect) {
        if (eff.stat) {
          p.statsIndex[eff.stat] = Math.max(0, Math.min(7, p.statsIndex[eff.stat] + eff.delta));
          if (p.statsIndex[eff.stat] === 0) statZeroHits++;
        }
        if (eff.hideStats) p.hideStats = true;
      }
    }
    if (type === 'omen') {
      omenCount++;
      const roll = rollDice(6);
      if (roll < omenCount && hauntTriggeredRound === null) return true;
    }
    return false;
  }

  // 模擬探索階段最多 16 輪
  for (let round = 1; round <= 16; round++) {
    for (const p of players) {
      let moves = Math.max(1, rollDice(getStatVal(p, 'speed')));
      for (let m = 0; m < moves; m++) {
        const cur = tiles.find((t) => t.floor === p.floor && t.x === p.x && t.y === p.y);
        if (!cur) break;
        const openDirs = Object.keys(DIRS).filter((d) => cur.doors[d]);
        if (openDirs.length === 0) break;

        // 優先往未探索的門走
        let chosen = openDirs.find((d) => {
          const nx = p.x + DIRS[d].dx;
          const ny = p.y + DIRS[d].dy;
          return nx >= -3 && nx <= 3 && ny >= -3 && ny <= 3 && !tiles.find((t) => t.floor === p.floor && t.x === nx && t.y === ny);
        });
        if (!chosen) {
          const validExisting = openDirs.filter((d) => {
            const nx = p.x + DIRS[d].dx;
            const ny = p.y + DIRS[d].dy;
            const ex = tiles.find((t) => t.floor === p.floor && t.x === nx && t.y === ny);
            return ex && ex.doors[DIRS[d].opp];
          });
          if (validExisting.length === 0) break;
          chosen = validExisting[Math.floor(Math.random() * validExisting.length)];
        }

        const nx = p.x + DIRS[chosen].dx;
        const ny = p.y + DIRS[chosen].dy;
        let target = tiles.find((t) => t.floor === p.floor && t.x === nx && t.y === ny);
        if (!target) {
          // weighted pick
          const cands = [];
          let totalW = 0;
          roomDeck.forEach((rt, idx) => {
            if (rt.floors.includes(p.floor)) {
              const w = rt.weight || 1;
              cands.push({ idx, w });
              totalW += w;
            }
          });
          let chosenTile;
          if (cands.length) {
            let r = Math.random() * totalW;
            let pickIdx = cands[0].idx;
            for (const c of cands) { r -= c.w; if (r <= 0) { pickIdx = c.idx; break; } }
            chosenTile = roomDeck.splice(pickIdx, 1)[0];
          } else {
            chosenTile = { id: 'extra', doors: { N: true, E: true, S: true, W: true }, cardType: null };
          }
          const req = DIRS[chosen].opp;
          let rot = 0;
          for (let r = 0; r < 4; r++) {
            if (rotateDoorsCW(chosenTile.doors, r)[req]) { rot = r; break; }
          }
          target = {
            ...chosenTile,
            floor: p.floor,
            x: nx,
            y: ny,
            doors: rotateDoorsCW(chosenTile.doors, rot),
            triggered: chosenTile.cardType === null
          };
          tiles.push(target);
          if (target.id === 'r_elevator' || target.id === 'r_collapsed_floor') foundBasementAccess = true;
        }
        p.x = target.x;
        p.y = target.y;
        if (target.cardType && !target.triggered) {
          target.triggered = true;
          const hauntNow = applyCard(p, target.cardType);
          if (hauntNow) hauntTriggeredRound = round;
          break;
        }
      }
      if (hauntTriggeredRound !== null) break;
    }
    if (hauntTriggeredRound !== null) break;
  }

  // 強制驗證該場指定劇本（覆蓋全部 50 個劇本）
  const npcsOk = forcedHaunt.secondaryNpcs.every((n) => !!NPC_DEFS[n.npcId]);
  const traitor = players[0];
  const survivors = players.slice(1);
  const isCoop = forcedHaunt.traitorGuide.roleTitle.includes('無叛徒');

  // 模擬作祟階段勝率（以 4+ / 5+ 檢定對抗簡化模擬）
  let traitorScore = 0;
  let survivorScore = 0;
  const targetScore = 3;
  let hauntRounds = 0;
  while (hauntRounds < 10 && traitorScore < targetScore && survivorScore < targetScore) {
    hauntRounds++;
    // 叛徒回合
    if (!isCoop) {
      const bestTraitorStat = Math.max(getStatVal(traitor, 'might'), getStatVal(traitor, 'knowledge'), getStatVal(traitor, 'speed'));
      if (rollDice(bestTraitorStat) >= 5) traitorScore++;
    } else {
      // 合作局危機推進
      if (Math.random() < 0.38) traitorScore++;
    }
    // 生存者合作回合
    const activeHero = survivors[hauntRounds % survivors.length];
    const heroStat = Math.max(getStatVal(activeHero, 'speed'), getStatVal(activeHero, 'knowledge'), getStatVal(activeHero, 'sanity'), getStatVal(activeHero, 'might'));
    if (rollDice(heroStat) >= 5) survivorScore++;
  }

  return {
    hauntId: forcedHaunt.id,
    npcsOk,
    isCoop,
    hauntTriggeredRound: hauntTriggeredRound || 16,
    omenCount,
    foundBasementAccess,
    statZeroHits,
    cardsDrawn,
    avgFinalStats: {
      speed: players.reduce((s, p) => s + getStatVal(p, 'speed'), 0) / players.length,
      might: players.reduce((s, p) => s + getStatVal(p, 'might'), 0) / players.length,
      sanity: players.reduce((s, p) => s + getStatVal(p, 'sanity'), 0) / players.length,
      knowledge: players.reduce((s, p) => s + getStatVal(p, 'knowledge'), 0) / players.length
    },
    winner: survivorScore >= targetScore ? 'survivor' : traitorScore >= targetScore ? 'traitor' : 'draw',
    hauntRounds
  };
}

// 每個劇本各跑 2 場 = 100 場完整模擬
const results = [];
for (const h of HAUNTS) {
  results.push(runSingleSimulation(h));
  results.push(runSingleSimulation(h));
}

const total = results.length;
const avg = (fn) => (results.reduce((s, r) => s + fn(r), 0) / total).toFixed(2);
const cardDeltas = { speed: 0, might: 0, sanity: 0, knowledge: 0 };
for (const type of ['event', 'item', 'omen']) {
  for (const c of CARDS[type]) {
    for (const e of (c.autoEffect || [])) {
      if (e.stat) cardDeltas[e.stat] += e.delta;
    }
  }
}

console.log('=== SIMULATION SUMMARY ===');
console.log('Total games simulated:', total, '| Haunts covered:', new Set(results.map(r => r.hauntId)).size, '/ 50');
console.log('Invalid NPC links:', results.filter(r => !r.npcsOk).length);
console.log('Avg round haunt triggered:', avg(r => r.hauntTriggeredRound));
console.log('Avg omens drawn before haunt:', avg(r => r.omenCount));
console.log('Basement access discovery rate:', ((results.filter(r => r.foundBasementAccess).length / total) * 100).toFixed(1) + '%');
console.log('Total stat-hit-zero events:', results.reduce((s, r) => s + r.statZeroHits, 0));
console.log('Card pool net stat deltas:', cardDeltas);
console.log('Avg end-of-explore stats:', {
  speed: avg(r => r.avgFinalStats.speed),
  might: avg(r => r.avgFinalStats.might),
  sanity: avg(r => r.avgFinalStats.sanity),
  knowledge: avg(r => r.avgFinalStats.knowledge)
});
console.log('Haunt winners:', {
  survivor: results.filter(r => r.winner === 'survivor').length,
  traitor: results.filter(r => r.winner === 'traitor').length,
  draw: results.filter(r => r.winner === 'draw').length
});
console.log('Avg haunt duration (rounds):', avg(r => r.hauntRounds));
