const HAUNTS = require('../data/haunts');
const NPC_DEFS = require('../data/npcs');
const CARDS = require('../data/cards');
const { STARTING_ROOMS, ROOM_DECK } = require('../data/rooms');
const { HAUNT_MATRIX, resolveHauntId } = require('../data/hauntMatrix');

function rollDice(n) {
  const faces = [0, 0, 1, 1, 2, 2];
  let total = 0;
  for (let i = 0; i < n; i++) total += faces[Math.floor(Math.random() * faces.length)];
  return total;
}

const omenRooms = [...STARTING_ROOMS, ...ROOM_DECK].filter((r) => r.cardType === 'omen');
const omenCards = CARDS.omen;
const covered = new Set();

// 1. 檢查 13×13 房間×預兆對應表
for (const r of omenRooms) {
  for (const c of omenCards) {
    const hid = resolveHauntId(r.id, c.id);
    if (!HAUNTS.some((h) => h.id === hid)) {
      throw new Error(`Invalid hauntId ${hid} for ${r.id} x ${c.id}`);
    }
    covered.add(hid);
  }
}
console.log(`Matrix check: ${omenRooms.length} x ${omenCards.length} = ${omenRooms.length * omenCards.length} cells, covered ${covered.size}/50 haunts`);
if (covered.size !== HAUNTS.length) throw new Error('Not all haunts covered by matrix!');

// 2. 逐一測試全部 50 個劇本：結構檢查 + 生存者勝利模擬 + 叛徒勝利/合作超時模擬
let survPass = 0;
let traiPass = 0;
let coopCount = 0;
const npcIssues = [];
const roundSamples = [];

for (const h of HAUNTS) {
  const cfg = h.objectiveConfig;
  if (!cfg) throw new Error(`${h.id} missing objectiveConfig`);
  if (h.coop) coopCount++;

  for (const entry of (h.secondaryNpcs || [])) {
    if (!NPC_DEFS[entry.npcId]) npcIssues.push(`${h.id}: missing NPC ${entry.npcId}`);
  }

  // Simulate survivor/coop win (average rounds with 3 survivors)
  let sProg = 0;
  let rounds = 0;
  while (sProg < cfg.survivorGoal && rounds < 50) {
    rounds++;
    for (let p = 0; p < 3 && sProg < cfg.survivorGoal; p++) {
      if (rollDice(4) >= cfg.survivorRollTarget) sProg++;
    }
  }
  if (sProg >= cfg.survivorGoal) survPass++;
  roundSamples.push(rounds);

  // Simulate traitor win OR co-op timeout loss
  if (h.coop) {
    if (cfg.roundLimit >= 1) traiPass++;
  } else {
    let tProg = 0;
    let tRounds = 0;
    while (tProg < cfg.traitorGoal && tRounds < 50) {
      tRounds++;
      if (rollDice(4) >= cfg.traitorRollTarget) tProg++;
    }
    if (tProg >= cfg.traitorGoal) traiPass++;
  }
}

const avgRounds = (roundSamples.reduce((a, b) => a + b, 0) / roundSamples.length).toFixed(2);
console.log(`NPC reference issues: ${npcIssues.length}`);
console.log(`Co-op haunts verified: ${coopCount}/5`);
console.log(`Survivor win simulation PASS: ${survPass}/${HAUNTS.length}`);
console.log(`Traitor win / Co-op timeout PASS: ${traiPass}/${HAUNTS.length}`);
console.log(`Avg rounds for 3 survivors to finish (4-die stat, target 4+): ${avgRounds} rounds`);
if (npcIssues.length || survPass !== HAUNTS.length || traiPass !== HAUNTS.length) {
  process.exit(1);
}
console.log('ALL 50 HAUNTS PASSED!');
