/**
 * 圍桌小屋 (weizhuo-cabin) v4.0 — 5 大原版等級旗艦專屬劇本外掛模組
 * 每個劇本擁有完全獨立的狀態機與勝利規則，不共用泛用進度條！
 */
'use strict';

function ensureState(room, initFn) {
  if (!room.hauntState || typeof room.hauntState !== 'object') {
    room.hauntState = initFn();
  }
  return room.hauntState;
}

function getAliveByRole(room, isTraitor) {
  const tid = room.haunt ? room.haunt.traitorPlayerId : null;
  return (room.players || []).filter((p) => {
    if (!p || p.alive === false) return false;
    const pIsTraitor = Boolean(p.convertedToTraitor || (tid && p.playerId === tid));
    return isTraitor ? pIsTraitor : !pIsTraitor;
  });
}

function getAliveSurvivors(room) {
  return getAliveByRole(room, false);
}

const haunt19 = {
  id: 'haunt_19',
  modeBadge: '🐺 雙階段首領戰',
  summary: 'Phase 1「月光毛皮護盾」使物理傷害減半；搖響銀鈴或呼喚年糕吠叫即可破盾，轉入 Phase 2 狂暴暴露！',
  onSetup(room) {
    room.hauntState = { phase: 1, shieldActive: true, silverBellRung: false, niangaoBarked: false, bossHp: 14, bossMaxHp: 14, frenzyBonus: 0 };
    return room.hauntState;
  },
  customActions(room, player) {
    if (!player || player.alive === false) return [];
    const s = room.hauntState;
    if (!s || s.bossHp <= 0) return [];
    const isT = Boolean(player.convertedToTraitor || (room.haunt && room.haunt.traitorPlayerId === player.playerId));
    if (isT) return [{ id: 'howl_moonlight', label: s.phase === 1 ? '🌙 月光嚎叫（修補護盾）' : '🩸 狂暴嚎叫（傷害 +1）' }];
    const acts = [];
    if (s.phase === 1 && s.shieldActive) {
      if (!s.silverBellRung) acts.push({ id: 'ring_silver_bell', label: '🔔 搖響銀鈴（破盾）' });
      if (!s.niangaoBarked) acts.push({ id: 'call_niangao_bark', label: '🐶 呼喚年糕吠叫（破盾）' });
    }
    acts.push({ id: 'strike_werewolf', label: s.phase === 1 ? '⚔️ 猛擊狼王（減半）' : '🔥 全力斬擊（破防）' });
    return acts;
  },
  onAction(room, player, actionId) {
    const s = ensureState(room, () => this.onSetup(room));
    if (actionId === 'ring_silver_bell' && s.shieldActive) {
      s.silverBellRung = true; s.shieldActive = false; s.phase = 2;
      return { ok: true, message: `🔔「${player.name}」搖響銀鈴！月光護盾碎裂，狼王進入 Phase 2【狂暴暴露】！` };
    }
    if (actionId === 'call_niangao_bark' && s.shieldActive) {
      s.niangaoBarked = true; s.shieldActive = false; s.phase = 2;
      return { ok: true, message: `🐶「${player.name}」呼喚年糕大聲吠叫！護盾潰散，狼王進入 Phase 2【狂暴暴露】！` };
    }
    if (actionId === 'strike_werewolf') {
      const dmg = s.shieldActive ? 2 : 4;
      s.bossHp = Math.max(0, s.bossHp - dmg);
      return { ok: true, message: `⚔️「${player.name}」擊中狼王造成 ${dmg} 傷害${s.shieldActive ? '（遭護盾減半）' : '（弱點暴露）'}，剩餘 ${s.bossHp}/${s.bossMaxHp}！` };
    }
    if (actionId === 'howl_moonlight') {
      if (s.phase === 1) { s.bossHp = Math.min(s.bossMaxHp, s.bossHp + 2); return { ok: true, message: `🌙「${player.name}」月光嚎叫，狼王回復至 ${s.bossHp}/${s.bossMaxHp}！` }; }
      s.frenzyBonus += 1; return { ok: true, message: `🩸「${player.name}」狂暴嚎叫，狼王傷害加成升至 +${s.frenzyBonus}！` };
    }
    return { ok: false, message: '無效的專屬行動。' };
  },
  onRoundEnd(room) {
    const s = ensureState(room, () => this.onSetup(room));
    if (s.phase === 2 && s.bossHp > 0) {
      s.frenzyBonus = Math.min(3, s.frenzyBonus + 1);
      return { ok: true, message: `🐺 狼王狂暴氣息上升（+${s.frenzyBonus}）！` };
    }
    return { ok: true, message: null };
  },
  checkWin(room) {
    const s = room.hauntState;
    if (!s) return null;
    if (s.bossHp <= 0) return { winner: 'survivors', reason: '狼王已被徹底討伐！' };
    if (getAliveSurvivors(room).length === 0) return { winner: 'traitor', reason: '所有生存者皆倒在滿月之下。' };
    return null;
  }
};

const haunt41 = {
  id: 'haunt_41',
  modeBadge: '🌊 末日洪災倒數',
  summary: '大水與瘴氣每回合暴漲吞噬樓層！協力隊必須搶救地下室／大廳／閣樓 3 枚米寶並自二樓撤離。',
  onSetup(room) {
    room.hauntState = {
      floodLevel: 0, maxFloodLevel: 6, bulkheadSealed: false, collapsedFloors: [], evacuated: false,
      meepleSites: [
        { floor: 'basement', name: '地下室紅米寶', rescued: false },
        { floor: 'ground', name: '大廳藍米寶', rescued: false },
        { floor: 'upper', name: '閣樓金米寶', rescued: false }
      ]
    };
    return room.hauntState;
  },
  customActions(room, player) {
    if (!player || player.alive === false) return [];
    const s = room.hauntState;
    if (!s || s.evacuated) return [];
    const acts = [];
    const site = s.meepleSites.find((m) => !m.rescued && m.floor === player.floor);
    if (site) acts.push({ id: 'rescue_meeple', label: `🛟 搶救${site.name}` });
    if (!s.bulkheadSealed) acts.push({ id: 'seal_bulkhead', label: '🚧 封鎖防水閘門（緩水 1 回合）' });
    if (s.meepleSites.every((m) => m.rescued) && player.floor === 'upper') {
      acts.push({ id: 'evacuate_rooftop', label: '🚁 攜帶米寶自二樓撤離' });
    }
    return acts;
  },
  onAction(room, player, actionId) {
    const s = ensureState(room, () => this.onSetup(room));
    if (actionId === 'rescue_meeple') {
      const site = s.meepleSites.find((m) => !m.rescued && m.floor === player.floor);
      if (!site) return { ok: false, message: '目前樓層沒有待救援的米寶！' };
      site.rescued = true;
      const done = s.meepleSites.filter((m) => m.rescued).length;
      return { ok: true, message: `🛟「${player.name}」救回【${site.name}】（${done}/3）！` };
    }
    if (actionId === 'seal_bulkhead') {
      s.bulkheadSealed = true;
      return { ok: true, message: `🚧「${player.name}」封鎖防水閘門，擋下本回合水位暴漲！` };
    }
    if (actionId === 'evacuate_rooftop') {
      if (!s.meepleSites.every((m) => m.rescued)) return { ok: false, message: '尚有米寶受困！' };
      s.evacuated = true;
      return { ok: true, message: `🚁「${player.name}」成功帶著全數米寶撤離！` };
    }
    return { ok: false, message: '無效的專屬行動。' };
  },
  onRoundEnd(room) {
    const s = ensureState(room, () => this.onSetup(room));
    if (s.bulkheadSealed) {
      s.bulkheadSealed = false;
      return { ok: true, message: '🚧 防水閘門擋住了本回合浪潮（閘門已耗損）。' };
    }
    s.floodLevel = Math.min(s.maxFloodLevel, s.floodLevel + 1);
    let note = `🌊 水位暴漲至 ${s.floodLevel}/${s.maxFloodLevel}！`;
    if (s.floodLevel === 2) { s.collapsedFloors.push('basement'); note += ' 地下室遭淹沒！'; }
    if (s.floodLevel === 4) { s.collapsedFloors.push('ground'); note += ' 一樓淪陷！'; }
    return { ok: true, message: note };
  },
  checkWin(room) {
    const s = room.hauntState;
    if (!s) return null;
    if (s.evacuated) return { winner: 'survivors', reason: '所有遺失米寶皆已成功撤離！' };
    if (s.floodLevel >= s.maxFloodLevel) return { winner: 'traitor', reason: '大海嘯吞沒整棟圍桌小屋，救援失敗。' };
    if (getAliveSurvivors(room).length === 0) return { winner: 'traitor', reason: '所有救援隊員皆已喪生。' };
    return null;
  }
};

const haunt5 = {
  id: 'haunt_5',
  modeBadge: '🦠 感染陣營同化',
  summary: '感染達 4/4 的生存者不會死去，而是立即背叛倒戈加入叛徒陣營！消毒 2 次可解鎖淨化抗體。',
  onSetup(room) {
    room.hauntState = { infectionMax: 4, curedCount: 0, vaccineReady: false, antidoteDeployed: false, convertedIds: [] };
    return room.hauntState;
  },
  customActions(room, player) {
    if (!player || player.alive === false) return [];
    const s = room.hauntState;
    if (!s) return [];
    const isT = Boolean(player.convertedToTraitor || (room.haunt && room.haunt.traitorPlayerId === player.playerId));
    if (isT) return [{ id: 'spread_spores', label: '🦠 散播同化孢子（+1 層）' }];
    const acts = [{ id: 'treat_infection', label: `💉 消毒壓制感染（${s.curedCount}/2）` }];
    if (s.vaccineReady && !s.antidoteDeployed) acts.push({ id: 'deploy_antidote', label: '✨ 啟動淨化抗體（勝利）' });
    return acts;
  },
  onAction(room, player, actionId) {
    const s = ensureState(room, () => this.onSetup(room));
    if (actionId === 'spread_spores') {
      const target = getAliveSurvivors(room)[0];
      if (!target) return { ok: false, message: '已無可感染的生存者。' };
      target.infectionStacks = Math.min(4, (target.infectionStacks || 0) + 1);
      if (target.infectionStacks >= 4) {
        target.convertedToTraitor = true;
        s.convertedIds.push(target.playerId);
        return { ok: true, message: `🦠⚠️「${target.name}」感染達 4/4！他沒有倒下，而是倒戈加入叛徒陣營！` };
      }
      return { ok: true, message: `🦠「${player.name}」散播孢子，${target.name} 感染升至 ${target.infectionStacks}/4！` };
    }
    if (actionId === 'treat_infection') {
      player.infectionStacks = Math.max(0, (player.infectionStacks || 0) - 1);
      s.curedCount += 1;
      if (s.curedCount >= 2) s.vaccineReady = true;
      return { ok: true, message: `💉「${player.name}」完成消毒（累計 ${s.curedCount}/2）${s.vaccineReady ? '，淨化抗體已解鎖！' : '。'}` };
    }
    if (actionId === 'deploy_antidote' && s.vaccineReady) {
      s.antidoteDeployed = true;
      for (const p of getAliveSurvivors(room)) p.infectionStacks = 0;
      return { ok: true, message: `✨「${player.name}」啟動淨化抗體，徹底遏止同化！` };
    }
    return { ok: false, message: '無效的專屬行動。' };
  },
  onRoundEnd() { return { ok: true, message: null }; },
  checkWin(room) {
    const s = room.hauntState;
    if (!s) return null;
    if (s.antidoteDeployed) return { winner: 'survivors', reason: '淨化抗體已啟動，成功遏止同化！' };
    if (getAliveSurvivors(room).length === 0) return { winner: 'traitor', reason: '所有生存者均已倒戈或陣亡！' };
    return null;
  }
};

const haunt4 = {
  id: 'haunt_4',
  modeBadge: '🕯️ 三段驅魔儀式',
  summary: '嚴格順序狀態機：蒐集 2 條聖物線索 → 祝聖祭壇 → 執行最終驅魔！叛徒褻瀆 4 次即獲勝。',
  onSetup(room) {
    room.hauntState = { step: 'gather_clue', cluesFound: 0, requiredClues: 2, altarConsecrated: false, exorcismCast: false, disruptionCount: 0 };
    return room.hauntState;
  },
  customActions(room, player) {
    if (!player || player.alive === false) return [];
    const s = room.hauntState;
    if (!s || s.exorcismCast) return [];
    const isT = Boolean(player.convertedToTraitor || (room.haunt && room.haunt.traitorPlayerId === player.playerId));
    if (isT) return [{ id: 'desecrate_ritual', label: `🕯️ 褻瀆祭壇（${s.disruptionCount}/4）` }];
    if (s.step === 'gather_clue') return [{ id: 'gather_relic_clue', label: `🔍 蒐集聖物線索（${s.cluesFound}/2）` }];
    if (s.step === 'consecrate_altar') return [{ id: 'consecrate_altar', label: '✨ 祝聖祭壇（第二步）' }];
    if (s.step === 'perform_exorcism') return [{ id: 'perform_exorcism', label: '✝️ 執行最終驅魔' }];
    return [];
  },
  onAction(room, player, actionId) {
    const s = ensureState(room, () => this.onSetup(room));
    if (actionId === 'gather_relic_clue' && s.step === 'gather_clue') {
      s.cluesFound += 1;
      if (s.cluesFound >= s.requiredClues) s.step = 'consecrate_altar';
      return { ok: true, message: `🔍「${player.name}」尋得聖物線索（${s.cluesFound}/2）${s.step === 'consecrate_altar' ? '，已解鎖【祝聖祭壇】！' : '。'}` };
    }
    if (actionId === 'consecrate_altar' && s.step === 'consecrate_altar') {
      s.altarConsecrated = true; s.step = 'perform_exorcism';
      return { ok: true, message: `✨「${player.name}」祝聖祭壇完成！已解鎖最終【執行驅魔】！` };
    }
    if (actionId === 'perform_exorcism' && s.step === 'perform_exorcism') {
      s.exorcismCast = true; s.step = 'completed';
      return { ok: true, message: `✝️「${player.name}」完成驅魔聖詠！惡靈消散！` };
    }
    if (actionId === 'desecrate_ritual') {
      s.disruptionCount += 1;
      if (s.step === 'perform_exorcism') { s.altarConsecrated = false; s.step = 'consecrate_altar'; }
      return { ok: true, message: `🕯️「${player.name}」褻瀆祭壇！干擾累計 ${s.disruptionCount}/4！` };
    }
    return { ok: false, message: '尚未解鎖此儀式步驟！' };
  },
  onRoundEnd() { return { ok: true, message: null }; },
  checkWin(room) {
    const s = room.hauntState;
    if (!s) return null;
    if (s.exorcismCast) return { winner: 'survivors', reason: '三段驅魔儀式圓滿完成！' };
    if (s.disruptionCount >= 4) return { winner: 'traitor', reason: '儀式遭到 4 次褻瀆而徹底崩潰！' };
    return null;
  }
};

const haunt3 = {
  id: 'haunt_3',
  modeBadge: '🐶 護送年糕逃亡',
  summary: '生存者須拾取「年糕／逃脫鑰匙」並親自攜帶至玄關 (0,0) 撤離；叛徒可搶奪並保管 3 回合奪勝！',
  onSetup(room) {
    room.hauntState = { carrierId: null, carrierRole: null, holdTurns: 0, escaped: false };
    return room.hauntState;
  },
  customActions(room, player) {
    if (!player || player.alive === false) return [];
    const s = room.hauntState;
    if (!s || s.escaped) return [];
    const isT = Boolean(player.convertedToTraitor || (room.haunt && room.haunt.traitorPlayerId === player.playerId));
    if (s.carrierId === player.playerId) {
      if (!isT && player.floor === 'ground' && player.x === 0 && player.y === 0) {
        return [{ id: 'escape_with_key', label: '🚪 帶著年糕衝出玄關！' }];
      }
      return [];
    }
    if (!s.carrierId) return [{ id: 'pickup_key', label: '🐶 護送年糕 / 拾取鑰匙' }];
    return [{ id: 'steal_key', label: '🤲 搶奪年糕 / 鑰匙' }];
  },
  onAction(room, player, actionId) {
    const s = ensureState(room, () => this.onSetup(room));
    const isT = Boolean(player.convertedToTraitor || (room.haunt && room.haunt.traitorPlayerId === player.playerId));
    if (actionId === 'pickup_key' && !s.carrierId) {
      s.carrierId = player.playerId; s.carrierRole = isT ? 'traitor' : 'survivor'; s.holdTurns = 0;
      return { ok: true, message: `🐶「${player.name}」抱起了年糕與逃脫鑰匙！快衝向一樓玄關 (0,0)！` };
    }
    if (actionId === 'steal_key') {
      s.carrierId = player.playerId; s.carrierRole = isT ? 'traitor' : 'survivor'; s.holdTurns = 0;
      return { ok: true, message: `🤲「${player.name}」搶走了年糕與逃脫鑰匙！` };
    }
    if (actionId === 'escape_with_key' && s.carrierId === player.playerId && player.floor === 'ground' && player.x === 0 && player.y === 0) {
      s.escaped = true;
      return { ok: true, message: `🚪「${player.name}」成功護送年糕衝出玄關！` };
    }
    return { ok: false, message: '無效的專屬行動。' };
  },
  onRoundEnd(room) {
    const s = ensureState(room, () => this.onSetup(room));
    if (s.carrierRole === 'traitor') {
      s.holdTurns += 1;
      return { ok: true, message: `⚠️ 叛徒已扣留年糕與鑰匙 ${s.holdTurns}/3 回合！` };
    }
    return { ok: true, message: null };
  },
  checkWin(room) {
    const s = room.hauntState;
    if (!s) return null;
    if (s.escaped) return { winner: 'survivors', reason: '成功護送年糕與鑰匙逃出圍桌小屋！' };
    if (s.holdTurns >= 3) return { winner: 'traitor', reason: '叛徒連續扣留年糕與鑰匙滿 3 回合！' };
    return null;
  }
};

const PLUGINS = {
  haunt_19: haunt19,
  haunt_41: haunt41,
  haunt_5: haunt5,
  haunt_4: haunt4,
  haunt_3: haunt3
};

module.exports = {
  PLUGINS,
  getPlugin(hauntId) {
    return PLUGINS[hauntId] || null;
  }
};
