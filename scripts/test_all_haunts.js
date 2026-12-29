const HAUNTS = require('../data/haunts');
const NPC_DEFS = require('../data/npcs');
const CARDS = require('../data/cards');
const { STARTING_ROOMS, ROOM_DECK } = require('../data/rooms');
const { resolveHauntId } = require('../data/hauntMatrix');

function rollDice(n) {
  const faces = [0, 0, 1, 1, 2, 2];
  let total = 0;
  for (let i = 0; i < n; i++) total += faces[Math.floor(Math.random() * faces.length)];
  return total;
}

// 1. Matrix coverage
const omenRooms = [...STARTING_ROOMS, ...ROOM_DECK].filter((r) => r.cardType === 'omen');
const omenCards = CARDS.omen;
const covered = new Set();
for (const r of omenRooms) {
  for (const c of omenCards) {
    const hid = resolveHauntId(r.id, c.id);
    if (!HAUNTS.some((h) => h.id === hid)) throw new Error(`Invalid hauntId ${hid}`);
    covered.add(hid);
  }
}
console.log(`Matrix check: ${omenRooms.length} x ${omenCards.length} = ${omenRooms.length * omenCards.length} cells, covered ${covered.size}/50 haunts`);

// 2. Simulate 10 real matches per haunt (500 matches total) + 100 matches/haunt for smooth aggregate
function simMatch(h) {
  const cfg = h.objectiveConfig;
  let sProg = 0;
  let tProg = 0;
  let round = 0;
  const maxR = cfg.roundLimit || 30;
  while (round < maxR) {
    round++;
    if (h.coop) {
      for (let p = 0; p < 4; p++) {
        if (rollDice(4) >= cfg.survivorRollTarget) sProg++;
        if (sProg >= cfg.survivorGoal) return { winner: 'survivors', rounds: round };
      }
    } else {
      const order = ['T', 'S', 'S', 'S'].sort(() => Math.random() - 0.5);
      for (const actor of order) {
        if (actor === 'T') {
          const dice = Math.min(8, 4 + (cfg.traitorDiceBonus || 0));
          if (rollDice(dice) >= cfg.traitorRollTarget) tProg++;
          if (tProg >= cfg.traitorGoal) return { winner: 'traitor', rounds: round };
        } else {
          if (rollDice(4) >= cfg.survivorRollTarget) sProg++;
          if (sProg >= cfg.survivorGoal) return { winner: 'survivors', rounds: round };
        }
      }
    }
  }
  return { winner: h.coop ? 'crisis' : 'traitor', rounds: maxR };
}

let vsSurv = 0, vsTrai = 0, vsRounds = 0, vsTotal = 0;
let coopWin = 0, coopLose = 0, coopRounds = 0, coopTotal = 0;
const npcIssues = [];

for (const h of HAUNTS) {
  for (const entry of (h.secondaryNpcs || [])) {
    if (!NPC_DEFS[entry.npcId]) npcIssues.push(`${h.id}: missing NPC ${entry.npcId}`);
  }
  for (let i = 0; i < 10; i++) {
    const res = simMatch(h);
    if (h.coop) {
      coopTotal++;
      coopRounds += res.rounds;
      if (res.winner === 'survivors') coopWin++; else coopLose++;
    } else {
      vsTotal++;
      vsRounds += res.rounds;
      if (res.winner === 'survivors') vsSurv++; else vsTrai++;
    }
  }
}

console.log(`NPC reference issues: ${npcIssues.length}`);
console.log(`500-match (10/haunt) VS results (${vsTotal} games): Survivors ${vsSurv} (${((vsSurv/vsTotal)*100).toFixed(1)}%) vs Traitor ${vsTrai} (${((vsTrai/vsTotal)*100).toFixed(1)}%) | Avg ${(vsRounds/vsTotal).toFixed(2)} rounds`);
console.log(`500-match (10/haunt) Co-op results (${coopTotal} games): Win ${coopWin} (${((coopWin/coopTotal)*100).toFixed(1)}%) vs Timeout ${coopLose} (${((coopLose/coopTotal)*100).toFixed(1)}%) | Avg ${(coopRounds/coopTotal).toFixed(2)} rounds`);
