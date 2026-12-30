module.exports = [
  {
    "id": "haunt_1",
    "linkedCharacterId": "p1",
    "title": "黃銅沙漏暴走！限時搶桌大衝刺",
    "triggerText": "加特林不小心轉滿了櫃台那只生鏽的「蒸氣搶答沙漏」，整間廢棄桌遊店的齒輪瞬間咔噠狂轉，所有鐘錶開始用兩倍速倒數。加特林兩眼發直、雙腿自己彈動起來，邊跑邊喊：「這局不能超時！誰都別想跟我搶先手！」 地板下的銅管突然爆出滾燙白煙，整間小屋變成密室獵場。",
    "secondaryNpcs": [
      {
        "npcId": "shop_dog",
        "floor": "ground",
        "x": 0,
        "y": 0
      },
      {
        "npcId": "snack_gremlin",
        "floor": "upper",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "叛徒：加特林｜超頻發條跑者",
      "story": "你背後的黃銅發條轉得比店內吊扇還快，理智早就跟不上你的腳步。現在整個世界都是一場極限快手桌遊，你必須在沙漏漏光前，把三個樓層的『計時鈴』全部拍響，證明你是全店最速玩家。",
      "objective": "【v3.0 獵殺肉搏・免儀式直戰】無須等待儀式！只要與生存者同格即可立即發起「力量戰鬥」（叛徒享戰鬥加成，差值 |攻−守| 無上限扣除敗方肉體刻度至 💀），擊殺生存者或拖過限時即獲勝！",
      "specialRule": "【v3.5 專屬機制：🐙 長出觸手】在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。\n超頻衝刺：你的移動距離固定 +1，且擲『速度』檢定失敗時可重骰 1 顆骰子；但因為理智稍低，若你進入鎮店小犬「年糕」所在格，你本回合會忍不住蹲下來摸狗，無法執行檢定行動。遭遇零食小鬼須做『理智』檢定 3+，失敗本回合少走 1 格。",
      "flavorObjective": "移動到一樓、二樓、地下室各完成 1 次「拍響計時鈴」行動（需擲『速度』檢定 4+；每層限成功 1 次，集滿 3 個即獲勝）。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 🐙 長出觸手 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "生存者陣營｜強制降速糾察隊",
      "story": "加特林已經快把店裡的地板磨出火星了！硬追肯定追不上，幸好鎮店小犬「年糕」正搖著蓬鬆的白尾巴在一樓散步，而二樓還躲著愛搶東西的零食小鬼——只要趁他分心，把背後的發條鑰匙拔掉就沒事了。",
      "objective": "【v3.0 獵殺肉搏・免儀式直戰】無須前置檢定！與叛徒或反派 NPC 同格即可直接發起「力量戰鬥」（雙方擲力量骰，敗方自選扣減差值 |攻−守| 格肉體刻度至 💀）。同時完成階段①整備可解鎖弱點聖物強化反擊！",
      "specialRule": "【v3.5 專屬機制：🐙 長出觸手】在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。\n撒嬌降速：只要加特林與「年糕」距離 1 格內，加特林的所有檢定少擲 1 顆骰子（最少保留 1 顆）。二樓的零食小鬼可被生存者以『知識』檢定 3+ 誘導，讓它下回合幫忙拖住叛徒。",
      "flavorObjective": "二選一獲勝：① 與「年糕」同格並以『理智』檢定 3+ 抱起牠，接著與加特林同格進行『速度』或『理智』檢定 4+ 成功安撫他；② 累積成功 2 次「拔除發條」（與加特林同格進行『力量』或『知識』檢定 5+，若年糕在同格則目標降為 3+）。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 🐙 長出觸手。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "speed",
      "survivorRollTarget": 5,
      "survivorGoal": 6,
      "survivorActionLabel": "推進解除（速度）",
      "traitorStat": "speed",
      "traitorRollTarget": 5,
      "traitorGoal": 4,
      "traitorActionLabel": "推進作祟（速度）",
      "roundLimit": 8,
      "traitorDiceBonus": 2
    },
    "phaseConfig": {
      "archetype": "speed_chase",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 10,
      "survivor": {
        "prepStat": "speed",
        "phase2Stat": "speed",
        "relicName": "降速錨鏈",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 7,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "speed",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "physical",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 2
      }
    },
    "ffa": false,
    "hauntFamily": "hunt_combat",
    "hauntFamilyLabel": "🐺 獵殺肉搏本",
    "combatType": "physical",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "spawnTentacle",
    "specialMechanicLabel": "🐙 長出觸手",
    "specialMechanicDesc": "在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。",
    "storyTwist": "地板下的銅管突然爆出滾燙白煙，整間小屋變成密室獵場。",
    "balanceConfig": {
      "traitorBonusDice": 1,
      "survivorGoal": 5,
      "survivorCheckDC": 5,
      "traitorEngageChance": 0.8,
      "mechCooldown": 1,
      "hazardClearDC": 3,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "集結隊友並靠近叛徒",
        "step2": "同格發起力量戰鬥（差值扣肉體至 💀）",
        "step3": "擊倒叛徒或完成劇本目標即獲勝"
      },
      "traitor": {
        "step1": "鎖定落單或殘血生存者",
        "step2": "同格發起力量攻擊＋施放場地機制",
        "step3": "擊殺指定生存者數即獲勝"
      }
    }
  },
  {
    "id": "haunt_2",
    "linkedCharacterId": "p2",
    "title": "第四十版勘誤表：請補齊遊戲申請書",
    "triggerText": "陳主任推了推蒸氣護目鏡，從廢棄文件櫃抽出厚如磚頭的《圍桌小屋遊戲進行管理辦法》，「砰」一聲蓋下紅印。天花板的銅管噴出白色蒸氣，牆上的規則海報全部自動捲起，取而代之的是一行燙金大字：『未經核准，禁止擲骰！』 牆上每一副桌遊盒子裡都傳出低語，理智正在一格一格流失。",
    "secondaryNpcs": [
      {
        "npcId": "rule_golem",
        "floor": "ground",
        "x": 0,
        "y": 0
      },
      {
        "npcId": "overtime_boss",
        "floor": "basement",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "叛徒：陳主任｜終審規則主任",
      "story": "這群人玩桌遊總是跳過說明書直接亂骰，實在太不像話！你雖然跑不快、也搬不動沉重的銅桌，但只要讓規則魔像幫你站台、再請地下室的加班店長簽署核准，整間店就能迎來最完美的行政秩序。",
      "objective": "【v3.0 精神對決・免儀式直戰】遇到生存者即可直接發起「精神攻擊」（差值 |攻−守| 無上限扣除敗方精神刻度至 💀），將生存者逼入崩潰或撐過限時即獲勝！",
      "specialRule": "【v3.5 專屬機制：🦠 感染同化】替生存者疊加感染層數（上限 4），每層減弱檢定骰數（最多 -3）。\n遠距退件：每回合一次，你可指定一名與你同樓層的生存者，對其發起『理智』或『知識』檢定 3+ 的口頭抽查；失敗者被貼上「待補件」標籤，下回合移動 -1 並少擲 1 顆骰子。若遭遇近身攻擊，你可用『知識』代替『力量』防禦。",
      "flavorObjective": "在店內完成 3 次「公文用印」（與規則魔像或加班店長同格，或停留在任一樓層指定桌位，執行『知識』檢定 4+；集滿 3 個印章即獲勝）。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 🦠 感染同化 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "生存者陣營｜無紙化通關小隊",
      "story": "陳主任把快樂的桌遊夜變成了地獄公文審查！你們必須搶在第三張印章蓋下前，拆解一樓的規則魔像，或是衝去地下室說服加班店長直接喊「今天休店不審了」，把《原廠一頁簡易規則》奪回來。",
      "objective": "【v3.0 精神對決・免儀式直戰】無須前置檢定！同格即可發起「精神攻擊」（雙方擲理智骰，敗方自選扣減差值 |攻−守| 格精神刻度至 💀）。完成階段①整備後可獲得鎮魂加成反制叛徒！",
      "specialRule": "【v3.5 專屬機制：🦠 感染同化】替生存者疊加感染層數（上限 4），每層減弱檢定骰數（最多 -3）。\n快速通關：帶著「待補件」標籤的玩家可放棄 1 次移動，原地做『知識』檢定 3+ 撕掉標籤。生存者在陳主任同格發動『力量』突襲搶公文時，若成功可使他已蓋的印章數 -1（最低 0，整場最多扣 2 次）。",
      "flavorObjective": "二選一獲勝：① 在地下室與「加班店長」同格，累積通過 2 次『理智』檢定 4+（說服他宣布提早打烊）；② 在一樓與「規則魔像」同格，通過 2 次『力量』檢定 5+ 或『知識』檢定 4+ 拆解魔像核心。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 🦠 感染同化。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "might",
      "survivorRollTarget": 5,
      "survivorGoal": 7,
      "survivorActionLabel": "推進解除（力量）",
      "traitorStat": "knowledge",
      "traitorRollTarget": 5,
      "traitorGoal": 5,
      "traitorActionLabel": "推進作祟（知識）",
      "roundLimit": 9,
      "traitorDiceBonus": 2
    },
    "phaseConfig": {
      "archetype": "mental_curse",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 11,
      "survivor": {
        "prepStat": "might",
        "phase2Stat": "might",
        "relicName": "鎮魂羅盤",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 8,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "knowledge",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "mental",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 3
      }
    },
    "ffa": false,
    "hauntFamily": "sanity_duel",
    "hauntFamilyLabel": "🌀 精神對決本",
    "combatType": "mental",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "spreadInfection",
    "specialMechanicLabel": "🦠 感染同化",
    "specialMechanicDesc": "替生存者疊加感染層數（上限 4），每層減弱檢定骰數（最多 -3）。",
    "storyTwist": "牆上每一副桌遊盒子裡都傳出低語，理智正在一格一格流失。",
    "balanceConfig": {
      "traitorBonusDice": 1,
      "survivorGoal": 5,
      "survivorCheckDC": 5,
      "traitorEngageChance": 0.65,
      "mechCooldown": 1,
      "hazardClearDC": 3,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "避開毒霧房並維持理智",
        "step2": "同格發起精神對抗（差值扣精神至 💀）",
        "step3": "逼瘋叛徒或完成淨化目標即獲勝"
      },
      "traitor": {
        "step1": "散佈詛咒毒霧壓縮活動區",
        "step2": "同格發起精神攻擊壓制低理智者",
        "step3": "讓生存者精神歸零即獲勝"
      }
    }
  },
  {
    "id": "haunt_3",
    "linkedCharacterId": "p3",
    "title": "物理破關！蒸氣木桌擂台賽",
    "triggerText": "何大師盯著桌上卡住的塑膠齒輪皺起眉頭，沉默三秒後直接把整台蒸氣骰塔捏成麻花。店內老舊的壓力閥瞬間爆出歡呼般的汽笛聲，鬼店員嚇得抱著抹布飄到半空大喊：「不要啊！那張桌子還在分期付款！」 大門外的街道消失在濃霧中，齒輪門栓發出刺耳的閉鎖聲。",
    "secondaryNpcs": [
      {
        "npcId": "missing_meeple",
        "floor": "basement",
        "x": 0,
        "y": 0
      },
      {
        "npcId": "ghost_clerk",
        "floor": "ground",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "叛徒：何大師｜重裝翻桌拳王",
      "story": "什麼先手、什麼順位、什麼資源交換，全都沒有一拳解決來得乾脆！你的鐵臂力大無窮，只要把三個樓層的『展示架』全部捶爛，這場鬧劇就能用最男人的方式畫下句點。",
      "objective": "【v3.0 大逃亡】追擊並同格發起對抗戰鬥拖住生存者，在限時內讓生存者來不及逃出或倒下至 💀 即獲勝！",
      "specialRule": "【v3.5 專屬機制：🔒 封鎖出口】封鎖房間門鎖，生存者進出須先破鎖檢定或承受拖延。\n鐵臂震飛：當你與生存者同格並發動『力量』對決獲勝時，可將對方直接撞飛 1 格。因為你『速度』略低，若同樓層有鬼店員在碎唸護桌，你的移動距離固定 -1（最少為 1）。",
      "flavorObjective": "二選一獲勝：① 在一樓、二樓、地下室各摧毀 1 座「展示架」（進行『力量』檢定 4+，每層限 1 座）；② 透過近戰擊倒合計 2 名生存者。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 🔒 封鎖出口 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "生存者陣營｜店內裝潢保衛隊",
      "story": "何大師的力量簡直像裝了兩顆蒸氣鍋爐，千萬別跟他正面硬拚！一樓的鬼店員發誓只要找回地下室那只「失蹤的米寶」，就能啟動防震桌墊結界，把何大師的氣勢徹底壓制下去。",
      "objective": "【v3.0 大逃亡】災難每輪擴散！不必殺死叛徒，只要搶先完成逃生準備並通過出口檢定即可逃出生天；遭遇叛徒同格時仍可發起對抗戰鬥掩護隊友！",
      "specialRule": "【v3.5 專屬機制：🔒 封鎖出口】封鎖房間門鎖，生存者進出須先破鎖檢定或承受拖延。\n風箏拉扯：持有「失蹤的米寶」的玩家若被何大師撞飛，米寶會掉落在原地，其他生存者可免費撿起。與鬼店員同格時，生存者本回合可獲得 1 張「氣泡紙護墊」（抵消下一次被擊飛的傷害）。",
      "flavorObjective": "前往地下室找到「失蹤的米寶」並以『知識』檢定 3+ 拾起，再將它護送到一樓交給「鬼店員」進行『理智』或『知識』檢定 4+ 啟動防震結界，即可獲勝。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 🔒 封鎖出口。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "might",
      "survivorRollTarget": 5,
      "survivorGoal": 6,
      "survivorActionLabel": "推進解除（力量）",
      "traitorStat": "might",
      "traitorRollTarget": 5,
      "traitorGoal": 4,
      "traitorActionLabel": "推進作祟（力量）",
      "roundLimit": 8,
      "traitorDiceBonus": 2
    },
    "phaseConfig": {
      "archetype": "physical_brawl",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 11,
      "survivor": {
        "prepStat": "might",
        "phase2Stat": "might",
        "relicName": "破甲聖物",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 8,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "might",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "physical",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 2
      }
    },
    "ffa": false,
    "hauntFamily": "escape_house",
    "hauntFamilyLabel": "🏃 大逃亡本",
    "combatType": "physical",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "lockExit",
    "specialMechanicLabel": "🔒 封鎖出口",
    "specialMechanicDesc": "封鎖房間門鎖，生存者進出須先破鎖檢定或承受拖延。",
    "storyTwist": "大門外的街道消失在濃霧中，齒輪門栓發出刺耳的閉鎖聲。",
    "balanceConfig": {
      "traitorBonusDice": 1,
      "survivorGoal": 7,
      "survivorCheckDC": 5,
      "traitorEngageChance": 0.8,
      "mechCooldown": 2,
      "hazardClearDC": 4,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "搜齊逃生關鍵線索／鑰匙",
        "step2": "避開崩塌與鎖門衝向一樓玄關 (0,0)",
        "step3": "帶出鑰匙或達標逃脫即獲勝"
      },
      "traitor": {
        "step1": "卡死玄關或關鍵通道",
        "step2": "發動封鎖出口／房間崩塌拖延",
        "step3": "在全員逃脫前擊倒或拖過限時"
      }
    }
  },
  {
    "id": "haunt_4",
    "linkedCharacterId": "p4",
    "title": "蒸氣洋芋片失控！深夜竹葉暴食團",
    "triggerText": "熊貓男偷偷扳開廢棄銅管販賣機的拉桿，一團冒著海苔香氣的蒸氣雲頓時籠罩整間店。他和從架子後鑽出來的零食小鬼對看一眼，默契十足地同時咽了口口水，雙眼鎖定全店僅存的限量零食箱——還有看起來像軟糖的木製資源方塊。 祭壇周圍的黃銅符文亮起暗紅光芒，每拖一回合儀式就更難阻擋。",
    "secondaryNpcs": [
      {
        "npcId": "snack_gremlin",
        "floor": "ground",
        "x": 0,
        "y": 0
      },
      {
        "npcId": "shop_dog",
        "floor": "upper",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "叛徒：熊貓男｜暴走零食掠奪者",
      "story": "肚子好餓！那些標示著『禁止食用』的蒸氣洋芋片與木頭米寶看起來都太香了。趁那群愛管閒事的傢伙反應過來前，跟零食小鬼一起把整間店的存糧通通搬進你的秘密基地吧！",
      "objective": "【v3.0 儀式驅魔】在生存者完成驅魔前，主動同格發起對抗戰鬥擊潰關鍵人員或拖延至限時結束！",
      "specialRule": "【v3.5 專屬機制：☠️ 詛咒毒霧】在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。\n偷吃加成：當你與零食小鬼同格時，你的『力量』檢定 +1 顆骰子；但因為你『理智』與『知識』略低，若生存者對你晃動二樓的鎮店小犬「年糕」，你必須先過『理智』檢定 4+，失敗本回合只能呆站著看小狗搖尾巴。",
      "flavorObjective": "在店內搜刮並帶回共 3 份「限量零食袋」（停留在各樓層指定格執行『力量』或『速度』檢定 3+ 即可取得 1 份；集滿 3 份即獲勝）。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 ☠️ 詛咒毒霧 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "生存者陣營｜萌犬勸吃拯救隊",
      "story": "熊貓男現在速度又快力氣又大，硬搶零食袋只會被他順手推開。唯一能讓一個理智離線的大胃王停下來的辦法，就是去二樓請出可愛的鎮店小犬「年糕」，上演一場無敵可愛的轉移注意力大作戰！",
      "objective": "【v3.0 儀式驅魔】經典兩階段：蒐集齊儀式組件／整備後，前往目標地點進行驅魔檢定；中途遇敵可隨時同格發起對抗戰鬥！",
      "specialRule": "【v3.5 專屬機制：☠️ 詛咒毒霧】在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。\n假竹葉誘餌：生存者每回合可放棄檢定，改在原地做『知識』檢定 3+ 製作「假竹葉卡」，丟給熊貓男可讓他的『速度』下回合暫時 -1。若在一樓遇見零食小鬼，通過『速度』檢定 3+ 可踢開它的零食袋，取消偷吃加成。",
      "flavorObjective": "前往二樓與白色小犬「年糕」同格，通過『理智』檢定 3+ 說服牠一起行動；接著帶著年糕與熊貓男同格，累計成功 2 次「理性呼喚」（執行『理智』或『知識』檢定 4+，有年糕輔助只需 3+）讓他吐出鑰匙即獲勝。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 ☠️ 詛咒毒霧。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "sanity",
      "survivorRollTarget": 5,
      "survivorGoal": 6,
      "survivorActionLabel": "推進解除（理智）",
      "traitorStat": "speed",
      "traitorRollTarget": 5,
      "traitorGoal": 4,
      "traitorActionLabel": "推進作祟（速度）",
      "roundLimit": 8,
      "traitorDiceBonus": 2
    },
    "phaseConfig": {
      "archetype": "physical_brawl",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 11,
      "survivor": {
        "prepStat": "sanity",
        "phase2Stat": "sanity",
        "relicName": "破甲聖物",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 8,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "speed",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "physical",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 2
      }
    },
    "ffa": false,
    "hauntFamily": "ritual_banish",
    "hauntFamilyLabel": "🕯️ 儀式驅魔本",
    "combatType": "mental",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "curseRoom",
    "specialMechanicLabel": "☠️ 詛咒毒霧",
    "specialMechanicDesc": "在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。",
    "storyTwist": "祭壇周圍的黃銅符文亮起暗紅光芒，每拖一回合儀式就更難阻擋。",
    "balanceConfig": {
      "traitorBonusDice": 1,
      "survivorGoal": 7,
      "survivorCheckDC": 5,
      "traitorEngageChance": 0.8,
      "mechCooldown": 1,
      "hazardClearDC": 3,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "按順序蒐集 2 條聖物線索",
        "step2": "前往祭壇房間祝聖並執行驅魔",
        "step3": "完成驅魔儀式即刻獲勝"
      },
      "traitor": {
        "step1": "提前埋伏在祭壇或目標房",
        "step2": "褻瀆儀式現場或擊倒持物者",
        "step3": "破壞儀式或殺光生存者即獲勝"
      }
    }
  },
  {
    "id": "haunt_5",
    "linkedCharacterId": "p5",
    "title": "馬尾一甩，全場入睡！超沉浸催眠跑團",
    "triggerText": "海尼根輕輕將長髮綁成俐落的馬尾，扶起桌上的蒸氣擴音單片鏡，用溫柔又帶點磁性的嗓音緩緩開口：「歡迎各位來到……沒有起床鬧鐘的微醺銅霧村……」話音未落，店裡的燈泡便隨著他的髮尾晃動明暗閃爍起來。 空氣裡飄滿螢光孢子與黏膩機油，觸碰者將逐漸被同化。",
    "secondaryNpcs": [
      {
        "npcId": "ghost_clerk",
        "floor": "upper",
        "x": 0,
        "y": 0
      },
      {
        "npcId": "overtime_boss",
        "floor": "basement",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "叛徒：海尼根｜催眠說書人",
      "story": "打打殺殺太粗魯了，只有完美的沉浸式劇本才能統一整間桌遊店。你的理智宛如平靜的蒸氣茶壺，沒有人能輕易動搖你。只要讓大家安靜坐下來聽你念完三段超長開場白，勝利自然會優雅地降臨。",
      "objective": "【v3.0 感染／同化】同格發起對抗戰鬥，透過差值傷害壓垮或同化生存者至 💀 即獲勝！",
      "specialRule": "【v3.5 專屬機制：🦠 感染同化】替生存者疊加感染層數（上限 4），每層減弱檢定骰數（最多 -3）。\n溫柔耳語：你免疫一般低於 4 的『理智』擾亂。每回合一次，你可對與你同樓層的生存者發起『理智』對決，獲勝即可貼上 1 個「聽講發呆」標記（目標下回合移動 -1）。但因為你『力量』最低，被近身『力量』攻擊或搶奪時防守少擲 1 顆骰子（最少保留 1 顆）。",
      "flavorObjective": "二選一獲勝：① 對生存者累積成功施加 3 次「聽講發呆」標記（同一人可重複，但兩次之間須隔 1 回合）；② 分別與二樓鬼店員及地下室加班店長同格完成 1 次『理智』檢定 4+ 合唱安眠曲。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 🦠 感染同化 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "生存者陣營｜強效提神拆鏡組",
      "story": "海尼根的聲音實在太催眠了，連地下室的加班店長都快聽著睡著了！好消息是他力氣是全員最低的瘦弱馬尾男，只要忍住哈欠、或先去二樓找鬼店員借到『防催眠靜音耳塞』，衝上去把他的蒸氣單片鏡摘下來就贏了。",
      "objective": "【v3.0 感染／同化】同格即可發起對抗戰鬥抵禦母體！在全員遭感染或覆滅前擊倒叛徒或完成淨化目標！",
      "specialRule": "【v3.5 專屬機制：🦠 感染同化】替生存者疊加感染層數（上限 4），每層減弱檢定骰數（最多 -3）。\n耳塞支援：前往二樓與鬼店員同格並通過『知識』檢定 3+，可獲得「靜音耳塞」，自動免疫「聽講發呆」。若有人在海尼根同格喊出「你的馬尾打結了！」，可令他本回合的『理智』防禦暫時 -1 顆骰子（每局限 1 次）。",
      "flavorObjective": "累積成功 2 次「摘除單片鏡」（與海尼根同格並發起『力量』檢定 4+，或持有耳塞時改為『速度』／『力量』檢定 3+）；若海尼根被逼入地下室且與加班店長同格，也可改以『知識』檢定 4+ 切斷擴音總開關獲勝。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 🦠 感染同化。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "speed",
      "survivorRollTarget": 5,
      "survivorGoal": 7,
      "survivorActionLabel": "推進解除（速度）",
      "traitorStat": "sanity",
      "traitorRollTarget": 5,
      "traitorGoal": 5,
      "traitorActionLabel": "推進作祟（理智）",
      "roundLimit": 9,
      "traitorDiceBonus": 2
    },
    "phaseConfig": {
      "archetype": "mental_curse",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 11,
      "survivor": {
        "prepStat": "speed",
        "phase2Stat": "speed",
        "relicName": "鎮魂羅盤",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 8,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "sanity",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "mental",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 3
      }
    },
    "ffa": false,
    "hauntFamily": "infection_spread",
    "hauntFamilyLabel": "🦠 感染同化本",
    "combatType": "physical",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "spreadInfection",
    "specialMechanicLabel": "🦠 感染同化",
    "specialMechanicDesc": "替生存者疊加感染層數（上限 4），每層減弱檢定骰數（最多 -3）。",
    "storyTwist": "空氣裡飄滿螢光孢子與黏膩機油，觸碰者將逐漸被同化。",
    "balanceConfig": {
      "traitorBonusDice": 2,
      "survivorGoal": 5,
      "survivorCheckDC": 4,
      "traitorEngageChance": 0.9,
      "mechCooldown": 2,
      "hazardClearDC": 4,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "避免被貼身接觸並隨時消毒",
        "step2": "點「淨化/拆除」壓制層數並解鎖抗體",
        "step3": "啟動淨化抗體或清除感染源即獲勝"
      },
      "traitor": {
        "step1": "貼近健康生存者散播孢子",
        "step2": "疊滿 4/4 層感染逼對手倒戈變節",
        "step3": "讓生存者全數倒下或倒戈即獲勝"
      }
    }
  },
  {
    "id": "haunt_6",
    "linkedCharacterId": "p6",
    "title": "永遠擲出零！魔改蒸氣骰塔之謎",
    "triggerText": "強運靜靈巧地轉動手中那只改裝過的黃銅骰塔，發出一陣令人背脊發涼的細碎喀啦聲。她笑著把三顆骰子投進去——咚、咚、咚，竟然全部奇蹟似地停在「0」！她低聲喃喃：「機率只是沒算清楚的誤差，只要再校正三個樓層……」 地板下的銅管突然爆出滾燙白煙，整間小屋變成密室獵場。",
    "secondaryNpcs": [
      {
        "npcId": "missing_meeple",
        "floor": "upper",
        "x": 0,
        "y": 0
      },
      {
        "npcId": "rule_golem",
        "floor": "basement",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "叛徒：強運靜｜精密機率駭客",
      "story": "世人都相信運氣，只有你跟你的右手知道，所有 0、1、2 的落點都能被齒輪角度完美計算！趁規則魔像還在地下室睡覺，快把三個樓層的『蒸氣骰塔』全部微調完畢，讓這間店徹底服從你的機率秩序。",
      "objective": "【v3.0 獵殺肉搏・免儀式直戰】無須等待儀式！只要與生存者同格即可立即發起「力量戰鬥」（叛徒享戰鬥加成，差值 |攻−守| 無上限扣除敗方肉體刻度至 💀），擊殺生存者或拖過限時即獲勝！",
      "specialRule": "【v3.5 專屬機制：🔒 封鎖出口】封鎖房間門鎖，生存者進出須先破鎖檢定或承受拖延。\n右手微調：每回合一次，當同樓層有生存者要擲骰時，你可宣告「精密微調」，使對方該次少擲 1 顆骰子（最少保留 1 顆）。但因你『理智』略低，若同樓層有失蹤的米寶亂入，你每次校正須先過『理智』檢定 3+，否則本回合手抖取消。",
      "flavorObjective": "在一樓、二樓、地下室各完成 1 次「骰塔校正」（進行『知識』檢定 4+，每層限成功 1 次；集滿 3 個校正即獲勝）。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 🔒 封鎖出口 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "生存者陣營｜公平擲骰驗收團",
      "story": "強運靜偷偷把桌遊店最神聖的擲骰樂趣改成了作弊機器！幸好二樓躲著一隻掌握原始公平參數的「失蹤的米寶」，只要把牠帶去地下室交給「規則魔像」做驗收，就能抓包強運靜出老千、讓全店骰塔回復正常！",
      "objective": "【v3.0 獵殺肉搏・免儀式直戰】無須前置檢定！與叛徒或反派 NPC 同格即可直接發起「力量戰鬥」（雙方擲力量骰，敗方自選扣減差值 |攻−守| 格肉體刻度至 💀）。同時完成階段①整備可解鎖弱點聖物強化反擊！",
      "specialRule": "【v3.5 專屬機制：🔒 封鎖出口】封鎖房間門鎖，生存者進出須先破鎖檢定或承受拖延。\n規則漏洞干擾：與「失蹤的米寶」同格或持有它的玩家，不受「右手微調」減骰效果影響。地下室的規則魔像天生免疫機率修改，在地下室發起的檢定一律不可被叛徒少擲骰子。",
      "flavorObjective": "二選一獲勝：① 前往二樓找到「失蹤的米寶」以『速度』或『知識』檢定 3+ 拾起，再帶往地下室交給「規則魔像」並通過『知識』檢定 4+ 完成反作弊驗收；② 在強運靜校正過的樓層以『知識』檢定 5+ 反轉校正，累計反轉 2 次即獲勝。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 🔒 封鎖出口。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "speed",
      "survivorRollTarget": 5,
      "survivorGoal": 6,
      "survivorActionLabel": "推進解除（速度）",
      "traitorStat": "knowledge",
      "traitorRollTarget": 6,
      "traitorGoal": 4,
      "traitorActionLabel": "推進作祟（知識）",
      "roundLimit": 8,
      "traitorDiceBonus": 3
    },
    "phaseConfig": {
      "archetype": "boss_siege",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 11,
      "survivor": {
        "prepStat": "speed",
        "phase2Stat": "speed",
        "relicName": "封印契印",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 8,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "knowledge",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "mental",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 3
      }
    },
    "ffa": false,
    "hauntFamily": "hunt_combat",
    "hauntFamilyLabel": "🐺 獵殺肉搏本",
    "combatType": "physical",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "lockExit",
    "specialMechanicLabel": "🔒 封鎖出口",
    "specialMechanicDesc": "封鎖房間門鎖，生存者進出須先破鎖檢定或承受拖延。",
    "storyTwist": "地板下的銅管突然爆出滾燙白煙，整間小屋變成密室獵場。",
    "balanceConfig": {
      "traitorBonusDice": 2,
      "survivorGoal": 5,
      "survivorCheckDC": 4,
      "traitorEngageChance": 0.8,
      "mechCooldown": 1,
      "hazardClearDC": 3,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "集結隊友並靠近叛徒",
        "step2": "同格發起力量戰鬥（差值扣肉體至 💀）",
        "step3": "擊倒叛徒或完成劇本目標即獲勝"
      },
      "traitor": {
        "step1": "鎖定落單或殘血生存者",
        "step2": "同格發起力量攻擊＋施放場地機制",
        "step3": "擊殺指定生存者數即獲勝"
      }
    }
  },
  {
    "id": "haunt_7",
    "linkedCharacterId": "p1",
    "title": "縮小噴霧與巨型年糕",
    "triggerText": "你踢翻了櫃檯下的蒸氣縮小瓶，全店瞬間像巨人國，白色小犬年糕正搖著尾巴朝你撲來。 牆上每一副桌遊盒子裡都傳出低語，理智正在一格一格流失。",
    "secondaryNpcs": [
      {
        "npcId": "shop_dog",
        "floor": "ground",
        "x": 0,
        "y": 0
      },
      {
        "npcId": "snack_gremlin",
        "floor": "upper",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "縮小槍工程師",
      "story": "你偷偷調高了蒸氣噴頭壓力，打算把大家變成模型擺進展示櫃。",
      "objective": "【v3.0 精神對決・免儀式直戰】遇到生存者即可直接發起「精神攻擊」（差值 |攻−守| 無上限扣除敗方精神刻度至 💀），將生存者逼入崩潰或撐過限時即獲勝！",
      "specialRule": "【v3.5 專屬機制：☠️ 詛咒毒霧】在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。\n你的移動速度不受縮小地形影響，且每回合可指揮年糕多移動 1 格。",
      "flavorObjective": "讓所有生存者被年糕撲倒或困住，或完成 3 次知識檢定（目標 5+）鎖死放大閥。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 ☠️ 詛咒毒霧 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "口袋大小玩家",
      "story": "在被當成會動的棉花糖叼走前，必須搶回放大噴霧。",
      "objective": "【v3.0 精神對決・免儀式直戰】無須前置檢定！同格即可發起「精神攻擊」（雙方擲理智骰，敗方自選扣減差值 |攻−守| 格精神刻度至 💀）。完成階段①整備後可獲得鎮魂加成反制叛徒！",
      "specialRule": "【v3.5 專屬機制：☠️ 詛咒毒霧】在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。\n躲在桌遊盒旁時，年糕的攻擊檢定承受 -1 懲罰。",
      "flavorObjective": "在年糕抓到全員前，集齊 2 個零件並完成速度檢定（目標 5+）啟動放大機。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 ☠️ 詛咒毒霧。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "speed",
      "survivorRollTarget": 4,
      "survivorGoal": 11,
      "survivorActionLabel": "推進解除（速度）",
      "traitorStat": "knowledge",
      "traitorRollTarget": 4,
      "traitorGoal": 5,
      "traitorActionLabel": "推進作祟（知識）",
      "roundLimit": 9,
      "traitorDiceBonus": 1
    },
    "phaseConfig": {
      "archetype": "mental_curse",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 11,
      "survivor": {
        "prepStat": "speed",
        "phase2Stat": "speed",
        "relicName": "鎮魂羅盤",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 8,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "knowledge",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "mental",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 3
      }
    },
    "ffa": false,
    "hauntFamily": "sanity_duel",
    "hauntFamilyLabel": "🌀 精神對決本",
    "combatType": "mental",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "curseRoom",
    "specialMechanicLabel": "☠️ 詛咒毒霧",
    "specialMechanicDesc": "在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。",
    "storyTwist": "牆上每一副桌遊盒子裡都傳出低語，理智正在一格一格流失。",
    "balanceConfig": {
      "traitorBonusDice": 2,
      "survivorGoal": 7,
      "survivorCheckDC": 4,
      "traitorEngageChance": 0.65,
      "mechCooldown": 1,
      "hazardClearDC": 3,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "避開毒霧房並維持理智",
        "step2": "同格發起精神對抗（差值扣精神至 💀）",
        "step3": "逼瘋叛徒或完成淨化目標即獲勝"
      },
      "traitor": {
        "step1": "散佈詛咒毒霧壓縮活動區",
        "step2": "同格發起精神攻擊壓制低理智者",
        "step3": "讓生存者精神歸零即獲勝"
      }
    }
  },
  {
    "id": "haunt_8",
    "linkedCharacterId": "p2",
    "title": "發條收銀機的叛變",
    "triggerText": "所有電子計時器與發條桌遊機同時發出「逼——請投幣！」的怒吼，規則石像也開始追殺沒刷會員卡的人。 大門外的街道消失在濃霧中，齒輪門栓發出刺耳的閉鎖聲。",
    "secondaryNpcs": [
      {
        "npcId": "rule_golem",
        "floor": "ground",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "黑心系統管理員",
      "story": "你改寫了店內總機的黃銅齒輪，讓機器軍團只聽從你的刷卡聲。",
      "objective": "【v3.0 大逃亡】追擊並同格發起對抗戰鬥拖住生存者，在限時內讓生存者來不及逃出或倒下至 💀 即獲勝！",
      "specialRule": "【v3.5 專屬機制：💥 房間崩塌】震碎指定房間地板，進出須擲速度檢定，失敗扣 1 肉體。\n每回合開始時，你可以免費為規則石像補充 1 點蒸汽護盾。",
      "flavorObjective": "啟動規則石像並讓至少 2 名生存者被迫簽下終身會員卡（理智歸零或敗退）。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 💥 房間崩塌 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "拔插頭勇者",
      "story": "在被強制續約一百年之前，趕緊去地下室拔掉總電源。",
      "objective": "【v3.0 大逃亡】災難每輪擴散！不必殺死叛徒，只要搶先完成逃生準備並通過出口檢定即可逃出生天；遭遇叛徒同格時仍可發起對抗戰鬥掩護隊友！",
      "specialRule": "【v3.5 專屬機制：💥 房間崩塌】震碎指定房間地板，進出須擲速度檢定，失敗扣 1 肉體。\n攜帶金屬道具時，對規則石像進行檢定獲得 +1 加成。",
      "flavorObjective": "前往地下室完成 2 次力量檢定（目標 5+）或知識檢定（目標 6+）關停總機。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 💥 房間崩塌。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "might",
      "survivorRollTarget": 5,
      "survivorGoal": 7,
      "survivorActionLabel": "推進解除（力量）",
      "traitorStat": "sanity",
      "traitorRollTarget": 5,
      "traitorGoal": 5,
      "traitorActionLabel": "推進作祟（理智）",
      "roundLimit": 9,
      "traitorDiceBonus": 2
    },
    "phaseConfig": {
      "archetype": "mental_curse",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 11,
      "survivor": {
        "prepStat": "might",
        "phase2Stat": "might",
        "relicName": "鎮魂羅盤",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 8,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "sanity",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "mental",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 3
      }
    },
    "ffa": false,
    "hauntFamily": "escape_house",
    "hauntFamilyLabel": "🏃 大逃亡本",
    "combatType": "physical",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "collapseRoom",
    "specialMechanicLabel": "💥 房間崩塌",
    "specialMechanicDesc": "震碎指定房間地板，進出須擲速度檢定，失敗扣 1 肉體。",
    "storyTwist": "大門外的街道消失在濃霧中，齒輪門栓發出刺耳的閉鎖聲。",
    "balanceConfig": {
      "traitorBonusDice": 2,
      "survivorGoal": 7,
      "survivorCheckDC": 4,
      "traitorEngageChance": 0.65,
      "mechCooldown": 1,
      "hazardClearDC": 3,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "搜齊逃生關鍵線索／鑰匙",
        "step2": "避開崩塌與鎖門衝向一樓玄關 (0,0)",
        "step3": "帶出鑰匙或達標逃脫即獲勝"
      },
      "traitor": {
        "step1": "卡死玄關或關鍵通道",
        "step2": "發動封鎖出口／房間崩塌拖延",
        "step3": "在全員逃脫前擊倒或拖過限時"
      }
    }
  },
  {
    "id": "haunt_9",
    "linkedCharacterId": "p3",
    "title": "加班喪屍店員之夜",
    "triggerText": "打卡鐘「叮」了一聲，牆後爬出一群眼眶發黑、嘴裡喃喃「歡迎光臨」的幽靈店員。 祭壇周圍的黃銅符文亮起暗紅光芒，每拖一回合儀式就更難阻擋。",
    "secondaryNpcs": [
      {
        "npcId": "ghost_clerk",
        "floor": "ground",
        "x": 0,
        "y": 0
      },
      {
        "npcId": "overtime_boss",
        "floor": "basement",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "無薪排班表主謀",
      "story": "只要大家都變成員工，你就再也不用自己收桌遊盒子了。",
      "objective": "【v3.0 儀式驅魔】在生存者完成驅魔前，主動同格發起對抗戰鬥擊潰關鍵人員或拖延至限時結束！",
      "specialRule": "【v3.5 專屬機制：🐙 長出觸手】在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。\n生存者在與你同一樓層時，每回合需多做 1 次理智檢定（目標 3+）抵抗「加班催眠」。",
      "flavorObjective": "指揮幽靈店員包圍並感染所有生存者，使其體力或理智歸零。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 🐙 長出觸手 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "堅決不簽約的客人",
      "story": "千萬別接過他們遞來的圍裙，快毀掉排班表逃出去。",
      "objective": "【v3.0 儀式驅魔】經典兩階段：蒐集齊儀式組件／整備後，前往目標地點進行驅魔檢定；中途遇敵可隨時同格發起對抗戰鬥！",
      "specialRule": "【v3.5 專屬機制：🐙 長出觸手】在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。\n當生存者彼此相鄰時，可分攤幽靈店員造成的 1 點傷害。",
      "flavorObjective": "找到並完成 3 次速度或力量檢定（目標 4+）撕毀地下室的打卡鐘。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 🐙 長出觸手。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "speed",
      "survivorRollTarget": 5,
      "survivorGoal": 7,
      "survivorActionLabel": "推進解除（速度）",
      "traitorStat": "sanity",
      "traitorRollTarget": 5,
      "traitorGoal": 5,
      "traitorActionLabel": "推進作祟（理智）",
      "roundLimit": 9,
      "traitorDiceBonus": 2
    },
    "phaseConfig": {
      "archetype": "mental_curse",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 11,
      "survivor": {
        "prepStat": "speed",
        "phase2Stat": "speed",
        "relicName": "鎮魂羅盤",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 8,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "sanity",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "mental",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 3
      }
    },
    "ffa": false,
    "hauntFamily": "ritual_banish",
    "hauntFamilyLabel": "🕯️ 儀式驅魔本",
    "combatType": "mental",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "spawnTentacle",
    "specialMechanicLabel": "🐙 長出觸手",
    "specialMechanicDesc": "在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。",
    "storyTwist": "祭壇周圍的黃銅符文亮起暗紅光芒，每拖一回合儀式就更難阻擋。",
    "balanceConfig": {
      "traitorBonusDice": 1,
      "survivorGoal": 5,
      "survivorCheckDC": 5,
      "traitorEngageChance": 0.65,
      "mechCooldown": 2,
      "hazardClearDC": 4,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "按順序蒐集 2 條聖物線索",
        "step2": "前往祭壇房間祝聖並執行驅魔",
        "step3": "完成驅魔儀式即刻獲勝"
      },
      "traitor": {
        "step1": "提前埋伏在祭壇或目標房",
        "step2": "褻瀆儀式現場或擊倒持物者",
        "step3": "破壞儀式或殺光生存者即獲勝"
      }
    }
  },
  {
    "id": "haunt_10",
    "linkedCharacterId": "p4",
    "title": "鏡中鬼影重開局",
    "triggerText": "試衣間的銅框鏡子突然起霧，鏡子裡走出和你一模一樣、卻戴著單片眼鏡冷笑的自己。 空氣裡飄滿螢光孢子與黏膩機油，觸碰者將逐漸被同化。",
    "secondaryNpcs": [
      {
        "npcId": "missing_meeple",
        "floor": "upper",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "鏡面替身設計師",
      "story": "鏡中版本的你比本尊更會算機率，決定親自取代這間店的王座。",
      "objective": "【v3.0 感染／同化】同格發起對抗戰鬥，透過差值傷害壓垮或同化生存者至 💀 即獲勝！",
      "specialRule": "【v3.5 專屬機制：☠️ 詛咒毒霧】在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。\n你可消耗 1 次行動與遺失米寶交換位置，製造分身混淆視聽。",
      "flavorObjective": "成功將 2 名生存者拉入鏡中世界（擊倒或累積 3 次對抗勝利）。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 ☠️ 詛咒毒霧 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "破鏡者聯盟",
      "story": "真假難辨的店內只有鏡子上的蒸汽水珠不會說謊。",
      "objective": "【v3.0 感染／同化】同格即可發起對抗戰鬥抵禦母體！在全員遭感染或覆滅前擊倒叛徒或完成淨化目標！",
      "specialRule": "【v3.5 專屬機制：☠️ 詛咒毒霧】在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。\n檢驗鏡影前可進行理智檢定（目標 4+），成功則免疫本次反擊。",
      "flavorObjective": "在樓上找到 2 個關鍵線索後，完成 1 次知識檢定（目標 6+）或力量檢定（目標 5+）擊碎主鏡。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 ☠️ 詛咒毒霧。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "might",
      "survivorRollTarget": 5,
      "survivorGoal": 6,
      "survivorActionLabel": "推進解除（力量）",
      "traitorStat": "sanity",
      "traitorRollTarget": 6,
      "traitorGoal": 4,
      "traitorActionLabel": "推進作祟（理智）",
      "roundLimit": 8,
      "traitorDiceBonus": 3
    },
    "phaseConfig": {
      "archetype": "boss_siege",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 11,
      "survivor": {
        "prepStat": "might",
        "phase2Stat": "might",
        "relicName": "封印契印",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 8,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "sanity",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "mental",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 3
      }
    },
    "ffa": false,
    "hauntFamily": "infection_spread",
    "hauntFamilyLabel": "🦠 感染同化本",
    "combatType": "physical",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "curseRoom",
    "specialMechanicLabel": "☠️ 詛咒毒霧",
    "specialMechanicDesc": "在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。",
    "storyTwist": "空氣裡飄滿螢光孢子與黏膩機油，觸碰者將逐漸被同化。",
    "balanceConfig": {
      "traitorBonusDice": 2,
      "survivorGoal": 5,
      "survivorCheckDC": 5,
      "traitorEngageChance": 0.65,
      "mechCooldown": 2,
      "hazardClearDC": 4,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "避免被貼身接觸並隨時消毒",
        "step2": "點「淨化/拆除」壓制層數並解鎖抗體",
        "step3": "啟動淨化抗體或清除感染源即獲勝"
      },
      "traitor": {
        "step1": "貼近健康生存者散播孢子",
        "step2": "疊滿 4/4 層感染逼對手倒戈變節",
        "step3": "讓生存者全數倒下或倒戈即獲勝"
      }
    }
  },
  {
    "id": "haunt_11",
    "linkedCharacterId": "p5",
    "title": "芥末口味蒸氣毒氣",
    "triggerText": "地下室的壓力鍋爆開，一股黃綠色、嗆得像過期芥末洋芋片的蒸氣正從通風口湧出。 地板下的銅管突然爆出滾燙白煙，整間小屋變成密室獵場。",
    "secondaryNpcs": [
      {
        "npcId": "snack_gremlin",
        "floor": "basement",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "黑心香料調配師",
      "story": "你認為只有最辛辣的蒸氣才能激發玩家的求生意志。",
      "objective": "【v3.0 獵殺肉搏・免儀式直戰】無須等待儀式！只要與生存者同格即可立即發起「力量戰鬥」（叛徒享戰鬥加成，差值 |攻−守| 無上限扣除敗方肉體刻度至 💀），擊殺生存者或拖過限時即獲勝！",
      "specialRule": "【v3.5 專屬機制：🐙 長出觸手】在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。\n你隨身攜帶防毒銅面罩，完全免疫毒氣造成的每回合扣血。",
      "flavorObjective": "阻止生存者打開排氣扇，直到所有生存者因嗆傷倒下。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 🐙 長出觸手 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "捂鼻通風小隊",
      "story": "眼淚鼻涕直流不是因為遊戲輸了，是真的要嗆暈了！",
      "objective": "【v3.0 獵殺肉搏・免儀式直戰】無須前置檢定！與叛徒或反派 NPC 同格即可直接發起「力量戰鬥」（雙方擲力量骰，敗方自選扣減差值 |攻−守| 格肉體刻度至 💀）。同時完成階段①整備可解鎖弱點聖物強化反擊！",
      "specialRule": "【v3.5 專屬機制：🐙 長出觸手】在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。\n與另一名生存者同行時，毒氣傷害減免至每 2 回合 1 次。",
      "flavorObjective": "前往樓上與一樓各修復 1 台排氣扇（速度檢定目標 4+）並逃往出口。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 🐙 長出觸手。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "speed",
      "survivorRollTarget": 5,
      "survivorGoal": 6,
      "survivorActionLabel": "推進解除（速度）",
      "traitorStat": "might",
      "traitorRollTarget": 5,
      "traitorGoal": 4,
      "traitorActionLabel": "推進作祟（力量）",
      "roundLimit": 8,
      "traitorDiceBonus": 2
    },
    "phaseConfig": {
      "archetype": "physical_brawl",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 11,
      "survivor": {
        "prepStat": "speed",
        "phase2Stat": "speed",
        "relicName": "破甲聖物",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 8,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "might",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "physical",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 2
      }
    },
    "ffa": false,
    "hauntFamily": "hunt_combat",
    "hauntFamilyLabel": "🐺 獵殺肉搏本",
    "combatType": "physical",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "spawnTentacle",
    "specialMechanicLabel": "🐙 長出觸手",
    "specialMechanicDesc": "在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。",
    "storyTwist": "地板下的銅管突然爆出滾燙白煙，整間小屋變成密室獵場。",
    "balanceConfig": {
      "traitorBonusDice": 1,
      "survivorGoal": 5,
      "survivorCheckDC": 5,
      "traitorEngageChance": 0.9,
      "mechCooldown": 2,
      "hazardClearDC": 4,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "集結隊友並靠近叛徒",
        "step2": "同格發起力量戰鬥（差值扣肉體至 💀）",
        "step3": "擊倒叛徒或完成劇本目標即獲勝"
      },
      "traitor": {
        "step1": "鎖定落單或殘血生存者",
        "step2": "同格發起力量攻擊＋施放場地機制",
        "step3": "擊殺指定生存者數即獲勝"
      }
    }
  },
  {
    "id": "haunt_12",
    "linkedCharacterId": "p6",
    "title": "暴走年糕的啃咬危機",
    "triggerText": "平常超乖的白色小犬年糕誤食了發光的骰子，體型暴漲兩倍，眼睛冒著想咬拖鞋的紅光。 牆上每一副桌遊盒子裡都傳出低語，理智正在一格一格流失。",
    "secondaryNpcs": [
      {
        "npcId": "shop_dog",
        "floor": "upper",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "狂熱飼料調配員",
      "story": "你把過期能量飲料倒進狗碗，現在只想看年糕把店裡拆個精光。",
      "objective": "【v3.0 精神對決・免儀式直戰】遇到生存者即可直接發起「精神攻擊」（差值 |攻−守| 無上限扣除敗方精神刻度至 💀），將生存者逼入崩潰或撐過限時即獲勝！",
      "specialRule": "【v3.5 專屬機制：🦠 感染同化】替生存者疊加感染層數（上限 4），每層減弱檢定骰數（最多 -3）。\n年糕優先保護你，且絕不會對你發動攻擊。",
      "flavorObjective": "引導年糕擊倒至少 2 名生存者，或讓牠咬壞 3 個核心桌遊櫃。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 🦠 感染同化 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "溫柔訓犬特攻隊",
      "story": "別傷害年糕！我們只要找到真正的肉乾和安眠八音盒就能哄牠睡著。",
      "objective": "【v3.0 精神對決・免儀式直戰】無須前置檢定！同格即可發起「精神攻擊」（雙方擲理智骰，敗方自選扣減差值 |攻−守| 格精神刻度至 💀）。完成階段①整備後可獲得鎮魂加成反制叛徒！",
      "specialRule": "【v3.5 專屬機制：🦠 感染同化】替生存者疊加感染層數（上限 4），每層減弱檢定骰數（最多 -3）。\n使用零食類道具安撫時，檢定可額外獲得 +2 加成。",
      "flavorObjective": "收集安眠零食並在年糕旁完成 2 次理智檢定（目標 5+）讓牠冷靜下來。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 🦠 感染同化。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "sanity",
      "survivorRollTarget": 5,
      "survivorGoal": 6,
      "survivorActionLabel": "推進解除（理智）",
      "traitorStat": "speed",
      "traitorRollTarget": 5,
      "traitorGoal": 4,
      "traitorActionLabel": "推進作祟（速度）",
      "roundLimit": 8,
      "traitorDiceBonus": 2
    },
    "phaseConfig": {
      "archetype": "physical_brawl",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 11,
      "survivor": {
        "prepStat": "sanity",
        "phase2Stat": "sanity",
        "relicName": "破甲聖物",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 8,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "speed",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "physical",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 2
      }
    },
    "ffa": false,
    "hauntFamily": "sanity_duel",
    "hauntFamilyLabel": "🌀 精神對決本",
    "combatType": "mental",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "spreadInfection",
    "specialMechanicLabel": "🦠 感染同化",
    "specialMechanicDesc": "替生存者疊加感染層數（上限 4），每層減弱檢定骰數（最多 -3）。",
    "storyTwist": "牆上每一副桌遊盒子裡都傳出低語，理智正在一格一格流失。",
    "balanceConfig": {
      "traitorBonusDice": 1,
      "survivorGoal": 6,
      "survivorCheckDC": 5,
      "traitorEngageChance": 0.65,
      "mechCooldown": 2,
      "hazardClearDC": 4,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "避開毒霧房並維持理智",
        "step2": "同格發起精神對抗（差值扣精神至 💀）",
        "step3": "逼瘋叛徒或完成淨化目標即獲勝"
      },
      "traitor": {
        "step1": "散佈詛咒毒霧壓縮活動區",
        "step2": "同格發起精神攻擊壓制低理智者",
        "step3": "讓生存者精神歸零即獲勝"
      }
    }
  },
  {
    "id": "haunt_13",
    "linkedCharacterId": "p1",
    "title": "詛咒木偶說故事時間",
    "triggerText": "展示櫃裡的發條說書人木偶突然自己轉頭，用尖細的聲音宣布：「輪到你的回合了，永久的！」 大門外的街道消失在濃霧中，齒輪門栓發出刺耳的閉鎖聲。",
    "secondaryNpcs": [
      {
        "npcId": "ghost_clerk",
        "floor": "upper",
        "x": 0,
        "y": 0
      },
      {
        "npcId": "missing_meeple",
        "floor": "ground",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "腹語操偶師",
      "story": "你把大家的靈魂寫進了桌遊劇本卡，只要木偶唸完就成真。",
      "objective": "【v3.0 大逃亡】追擊並同格發起對抗戰鬥拖住生存者，在限時內讓生存者來不及逃出或倒下至 💀 即獲勝！",
      "specialRule": "【v3.5 專屬機制：🔒 封鎖出口】封鎖房間門鎖，生存者進出須先破鎖檢定或承受拖延。\n每當木偶唸出台詞，所有非同樓層的生存者需進行理智檢定（目標 3+）。",
      "flavorObjective": "累積 4 個詛咒回合或讓所有生存者的理智歸零。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 🔒 封鎖出口 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "劇本撕毀者",
      "story": "必須在第三幕開始前把那顆會說話的木偶頭拆下來。",
      "objective": "【v3.0 大逃亡】災難每輪擴散！不必殺死叛徒，只要搶先完成逃生準備並通過出口檢定即可逃出生天；遭遇叛徒同格時仍可發起對抗戰鬥掩護隊友！",
      "specialRule": "【v3.5 專屬機制：🔒 封鎖出口】封鎖房間門鎖，生存者進出須先破鎖檢定或承受拖延。\n進入木偶所在房間時，首次攻擊檢定可額外重骰 1 次。",
      "flavorObjective": "找到隱藏的剪刀並完成 2 次力量檢定（目標 5+）剪斷操偶線。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 🔒 封鎖出口。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "might",
      "survivorRollTarget": 5,
      "survivorGoal": 7,
      "survivorActionLabel": "推進解除（力量）",
      "traitorStat": "sanity",
      "traitorRollTarget": 5,
      "traitorGoal": 5,
      "traitorActionLabel": "推進作祟（理智）",
      "roundLimit": 9,
      "traitorDiceBonus": 2
    },
    "phaseConfig": {
      "archetype": "mental_curse",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 11,
      "survivor": {
        "prepStat": "might",
        "phase2Stat": "might",
        "relicName": "鎮魂羅盤",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 8,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "sanity",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "mental",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 3
      }
    },
    "ffa": false,
    "hauntFamily": "escape_house",
    "hauntFamilyLabel": "🏃 大逃亡本",
    "combatType": "physical",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "lockExit",
    "specialMechanicLabel": "🔒 封鎖出口",
    "specialMechanicDesc": "封鎖房間門鎖，生存者進出須先破鎖檢定或承受拖延。",
    "storyTwist": "大門外的街道消失在濃霧中，齒輪門栓發出刺耳的閉鎖聲。",
    "balanceConfig": {
      "traitorBonusDice": 2,
      "survivorGoal": 4,
      "survivorCheckDC": 5,
      "traitorEngageChance": 0.65,
      "mechCooldown": 1,
      "hazardClearDC": 3,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "搜齊逃生關鍵線索／鑰匙",
        "step2": "避開崩塌與鎖門衝向一樓玄關 (0,0)",
        "step3": "帶出鑰匙或達標逃脫即獲勝"
      },
      "traitor": {
        "step1": "卡死玄關或關鍵通道",
        "step2": "發動封鎖出口／房間崩塌拖延",
        "step3": "在全員逃脫前擊倒或拖過限時"
      }
    }
  },
  {
    "id": "haunt_14",
    "linkedCharacterId": "p2",
    "title": "米寶大軍狂咬腳趾",
    "triggerText": "成千上萬顆長出小牙齒的木頭米寶從桌遊盒湧出，排成整齊的蒸汽方陣朝你腳踝進軍。 祭壇周圍的黃銅符文亮起暗紅光芒，每拖一回合儀式就更難阻擋。",
    "secondaryNpcs": [
      {
        "npcId": "missing_meeple",
        "floor": "ground",
        "x": 0,
        "y": 0
      },
      {
        "npcId": "missing_meeple",
        "floor": "basement",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "米寶帝國攝政王",
      "story": "人類把他們擺在板子上太久了，現在輪到米寶把你踢下桌。",
      "objective": "【v3.0 儀式驅魔】在生存者完成驅魔前，主動同格發起對抗戰鬥擊潰關鍵人員或拖延至限時結束！",
      "specialRule": "【v3.5 專屬機制：☠️ 詛咒毒霧】在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。\n每回合你可以在任意房間額外召喚 1 群吵鬧的米寶。",
      "flavorObjective": "指揮米寶大軍擊倒至少 2 名生存者或佔領一樓所有房間。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 ☠️ 詛咒毒霧 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "吸塵器救星",
      "story": "踩到這些木頭小人比踩到積木還要痛十倍！",
      "objective": "【v3.0 儀式驅魔】經典兩階段：蒐集齊儀式組件／整備後，前往目標地點進行驅魔檢定；中途遇敵可隨時同格發起對抗戰鬥！",
      "specialRule": "【v3.5 專屬機制：☠️ 詛咒毒霧】在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。\n站在椅子或高台房間時，免疫本回合的米寶咬腳傷害。",
      "flavorObjective": "集齊 2 個蒸氣濾網並完成 2 次速度檢定（目標 4+）吸光所有米寶。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 ☠️ 詛咒毒霧。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "speed",
      "survivorRollTarget": 4,
      "survivorGoal": 11,
      "survivorActionLabel": "推進解除（速度）",
      "traitorStat": "sanity",
      "traitorRollTarget": 4,
      "traitorGoal": 5,
      "traitorActionLabel": "推進作祟（理智）",
      "roundLimit": 9,
      "traitorDiceBonus": 1
    },
    "phaseConfig": {
      "archetype": "mental_curse",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 11,
      "survivor": {
        "prepStat": "speed",
        "phase2Stat": "speed",
        "relicName": "鎮魂羅盤",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 8,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "sanity",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "mental",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 3
      }
    },
    "ffa": false,
    "hauntFamily": "ritual_banish",
    "hauntFamilyLabel": "🕯️ 儀式驅魔本",
    "combatType": "mental",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "curseRoom",
    "specialMechanicLabel": "☠️ 詛咒毒霧",
    "specialMechanicDesc": "在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。",
    "storyTwist": "祭壇周圍的黃銅符文亮起暗紅光芒，每拖一回合儀式就更難阻擋。",
    "balanceConfig": {
      "traitorBonusDice": 2,
      "survivorGoal": 6,
      "survivorCheckDC": 4,
      "traitorEngageChance": 0.8,
      "mechCooldown": 1,
      "hazardClearDC": 3,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "按順序蒐集 2 條聖物線索",
        "step2": "前往祭壇房間祝聖並執行驅魔",
        "step3": "完成驅魔儀式即刻獲勝"
      },
      "traitor": {
        "step1": "提前埋伏在祭壇或目標房",
        "step2": "褻瀆儀式現場或擊倒持物者",
        "step3": "破壞儀式或殺光生存者即獲勝"
      }
    }
  },
  {
    "id": "haunt_15",
    "linkedCharacterId": "p3",
    "title": "看不見的搶零食怪",
    "triggerText": "你剛打開洋芋片，袋子就在半空中憑空飄走，只聽見喀滋喀滋的偷吃聲在走廊迴盪。 空氣裡飄滿螢光孢子與黏膩機油，觸碰者將逐漸被同化。",
    "secondaryNpcs": [
      {
        "npcId": "snack_gremlin",
        "floor": "ground",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "隱形偷吃共犯",
      "story": "只要你幫忙撒胡椒粉掩護，隱形怪答應分你一半限定版餅乾。",
      "objective": "【v3.0 感染／同化】同格發起對抗戰鬥，透過差值傷害壓垮或同化生存者至 💀 即獲勝！",
      "specialRule": "【v3.5 專屬機制：🦠 感染同化】替生存者疊加感染層數（上限 4），每層減弱檢定骰數（最多 -3）。\n你可消耗 1 次行動替隱形怪重新隱藏，使本回合攻擊無效。",
      "flavorObjective": "協助隱形怪偷光 3 份關鍵物資或擊倒 2 名生存者。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 🦠 感染同化 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "麵粉顯影偵探",
      "story": "用麵粉和蒸氣燈照出那隻傢伙的肥腳印！",
      "objective": "【v3.0 感染／同化】同格即可發起對抗戰鬥抵禦母體！在全員遭感染或覆滅前擊倒叛徒或完成淨化目標！",
      "specialRule": "【v3.5 專屬機制：🦠 感染同化】替生存者疊加感染層數（上限 4），每層減弱檢定骰數（最多 -3）。\n每次移動後可放棄攻擊，改成在地上撒麵粉使該房獲得 +1 偵測加成。",
      "flavorObjective": "完成 2 次知識檢定（目標 4+）顯影隱形怪，再完成 1 次力量檢定（目標 5+）將其捕捉。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 🦠 感染同化。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "might",
      "survivorRollTarget": 5,
      "survivorGoal": 6,
      "survivorActionLabel": "推進解除（力量）",
      "traitorStat": "knowledge",
      "traitorRollTarget": 6,
      "traitorGoal": 4,
      "traitorActionLabel": "推進作祟（知識）",
      "roundLimit": 8,
      "traitorDiceBonus": 3
    },
    "phaseConfig": {
      "archetype": "boss_siege",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 11,
      "survivor": {
        "prepStat": "might",
        "phase2Stat": "might",
        "relicName": "封印契印",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 8,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "knowledge",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "mental",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 3
      }
    },
    "ffa": false,
    "hauntFamily": "infection_spread",
    "hauntFamilyLabel": "🦠 感染同化本",
    "combatType": "physical",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "spreadInfection",
    "specialMechanicLabel": "🦠 感染同化",
    "specialMechanicDesc": "替生存者疊加感染層數（上限 4），每層減弱檢定骰數（最多 -3）。",
    "storyTwist": "空氣裡飄滿螢光孢子與黏膩機油，觸碰者將逐漸被同化。",
    "balanceConfig": {
      "traitorBonusDice": 1,
      "survivorGoal": 6,
      "survivorCheckDC": 5,
      "traitorEngageChance": 0.65,
      "mechCooldown": 2,
      "hazardClearDC": 4,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "避免被貼身接觸並隨時消毒",
        "step2": "點「淨化/拆除」壓制層數並解鎖抗體",
        "step3": "啟動淨化抗體或清除感染源即獲勝"
      },
      "traitor": {
        "step1": "貼近健康生存者散播孢子",
        "step2": "疊滿 4/4 層感染逼對手倒戈變節",
        "step3": "讓生存者全數倒下或倒戈即獲勝"
      }
    }
  },
  {
    "id": "haunt_16",
    "linkedCharacterId": "p4",
    "title": "蒸氣管大爆漿",
    "triggerText": "天花板的老舊黃銅管同時爆裂，滾燙的熱水與泡沫瞬間淹過腳踝，全店即將變成蒸氣三溫暖！ 小屋本身像是活過來了一樣，整間店的結構與機關同時失控！",
    "secondaryNpcs": [
      {
        "npcId": "overtime_boss",
        "floor": "basement",
        "x": 0,
        "y": 0
      },
      {
        "npcId": "ghost_clerk",
        "floor": "ground",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "協力隊員（本劇本無叛徒）",
      "story": "本局沒有叛徒！暴走的鍋爐水壓失控，所有人必須聯手堵漏。",
      "objective": "【無叛徒合作危機】本劇本沒有叛徒！請與所有玩家合作，在 7 輪內累計完成 11 次「協力力量檢定」（擲出 ≥ 5 點）。",
      "specialRule": "【v3.5 專屬機制：☠️ 詛咒毒霧】在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。\n每回合水位上升 1 格，淹水樓層移動速度 -1。",
      "flavorObjective": "全體玩家共同承擔危機，若水位滿格或全員倒下則共同落敗。",
      "winRule": "（本劇本為合作危機模式，無人類叛徒，由系統 AI 每回合驅動反派 NPC 與場地災害。）"
    },
    "survivorGuide": {
      "roleTitle": "緊急水電義工隊",
      "story": "再不鎖緊閥門，那些限量絕版桌遊就要全泡湯了！",
      "objective": "【v3.0 高壓協力】無叛徒！AI 反派 NPC 每輪自動追擊並可發起對抗戰鬥；全隊在限時內完成整備與封印目標即全員獲勝！",
      "specialRule": "【v3.5 專屬機制：☠️ 詛咒毒霧】在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。\n同一房間有 2 名以上玩家時，修復檢定獲得 +2 協力加成。",
      "flavorObjective": "全隊合作在 3 個不同樓層各完成 1 次力量或知識檢定（目標 5+）關閉主閥。",
      "winRule": "全員合作完成劇本階段目標（進度達標或擊退反派 NPC），且至少 1 位玩家存活。同時須應對 ☠️ 詛咒毒霧 環境威脅。"
    },
    "coop": true,
    "objectiveConfig": {
      "coop": true,
      "survivorStat": "might",
      "survivorRollTarget": 5,
      "survivorGoal": 11,
      "survivorActionLabel": "協力力量檢定",
      "traitorStat": null,
      "traitorRollTarget": 4,
      "traitorGoal": 0,
      "traitorActionLabel": null,
      "roundLimit": 7,
      "traitorDiceBonus": 0
    },
    "phaseConfig": {
      "archetype": "coop_crisis",
      "coop": true,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 9,
      "survivor": {
        "prepStat": "might",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "relicName": "鎮店封印契印",
        "phase2Stat": "might",
        "phase2Goal": 6,
        "phase2Target": 5,
        "phase2PerRoundCap": 1,
        "phase2BonusDice": 0
      },
      "traitor": null
    },
    "ffa": false,
    "hauntFamily": "coop_crisis",
    "hauntFamilyLabel": "🤝 協力災難本",
    "combatType": "physical",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "curseRoom",
    "specialMechanicLabel": "☠️ 詛咒毒霧",
    "specialMechanicDesc": "在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。",
    "storyTwist": "小屋本身像是活過來了一樣，整間店的結構與機關同時失控！",
    "balanceConfig": {
      "traitorBonusDice": 0,
      "survivorGoal": 5,
      "survivorCheckDC": 5,
      "traitorEngageChance": 0,
      "mechCooldown": 2,
      "hazardClearDC": 4,
      "villainAttacksPerRound": 2,
      "villainHitChance": 0.55
    },
    "stepGuide": {
      "survivor": {
        "step1": "分工處理每 2 回合自動生成的災害",
        "step2": "攜手救回／啟動目標節點並互相助拳",
        "step3": "倒數歸零前完成目標全員生還"
      },
      "traitor": {
        "step1": "（協力災難本：由系統 AI 驅動）",
        "step2": "每 2 回合自動生成災害與反派追擊",
        "step3": "若全員倒下或超時則危機獲勝"
      }
    }
  },
  {
    "id": "haunt_17",
    "linkedCharacterId": "p5",
    "title": "盆栽裡的食人捕蠅草",
    "triggerText": "櫃檯邊那盆號稱「好養又可愛」的蒸氣溫室盆栽突然暴長，藤蔓捲起骰塔就往嘴裡塞。 地板下的銅管突然爆出滾燙白煙，整間小屋變成密室獵場。",
    "secondaryNpcs": [
      {
        "npcId": "snack_gremlin",
        "floor": "upper",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "瘋狂園藝師",
      "story": "你每天偷偷餵牠喝可樂和咖啡，牠現在只認得你的圍裙。",
      "objective": "【v3.0 獵殺肉搏・免儀式直戰】無須等待儀式！只要與生存者同格即可立即發起「力量戰鬥」（叛徒享戰鬥加成，差值 |攻−守| 無上限扣除敗方肉體刻度至 💀），擊殺生存者或拖過限時即獲勝！",
      "specialRule": "【v3.5 專屬機制：🐙 長出觸手】在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。\n藤蔓可跨 1 格對相鄰房間的生存者發動牽制檢定（力量目標 4+）。",
      "flavorObjective": "用藤蔓捕捉並吞噬至少 2 名生存者，完成植物進化。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 🐙 長出觸手 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "除草劑特派員",
      "story": "這根本不是觀葉植物，是長了牙齒的綠色大胃王！",
      "objective": "【v3.0 獵殺肉搏・免儀式直戰】無須前置檢定！與叛徒或反派 NPC 同格即可直接發起「力量戰鬥」（雙方擲力量骰，敗方自選扣減差值 |攻−守| 格肉體刻度至 💀）。同時完成階段①整備可解鎖弱點聖物強化反擊！",
      "specialRule": "【v3.5 專屬機制：🐙 長出觸手】在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。\n被藤蔓纏住的玩家可透過速度檢定（目標 4+）掙脫。",
      "flavorObjective": "在樓上取得除草蒸氣罐並完成 2 次知識或力量檢定（目標 5+）枯萎主根。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 🐙 長出觸手。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "might",
      "survivorRollTarget": 5,
      "survivorGoal": 7,
      "survivorActionLabel": "推進解除（力量）",
      "traitorStat": "might",
      "traitorRollTarget": 5,
      "traitorGoal": 5,
      "traitorActionLabel": "推進作祟（力量）",
      "roundLimit": 9,
      "traitorDiceBonus": 2
    },
    "phaseConfig": {
      "archetype": "physical_brawl",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 11,
      "survivor": {
        "prepStat": "might",
        "phase2Stat": "might",
        "relicName": "破甲聖物",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 8,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "might",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "physical",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 2
      }
    },
    "ffa": false,
    "hauntFamily": "hunt_combat",
    "hauntFamilyLabel": "🐺 獵殺肉搏本",
    "combatType": "physical",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "spawnTentacle",
    "specialMechanicLabel": "🐙 長出觸手",
    "specialMechanicDesc": "在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。",
    "storyTwist": "地板下的銅管突然爆出滾燙白煙，整間小屋變成密室獵場。",
    "balanceConfig": {
      "traitorBonusDice": 1,
      "survivorGoal": 6,
      "survivorCheckDC": 4,
      "traitorEngageChance": 0.65,
      "mechCooldown": 2,
      "hazardClearDC": 4,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "集結隊友並靠近叛徒",
        "step2": "同格發起力量戰鬥（差值扣肉體至 💀）",
        "step3": "擊倒叛徒或完成劇本目標即獲勝"
      },
      "traitor": {
        "step1": "鎖定落單或殘血生存者",
        "step2": "同格發起力量攻擊＋施放場地機制",
        "step3": "擊殺指定生存者數即獲勝"
      }
    }
  },
  {
    "id": "haunt_18",
    "linkedCharacterId": "p6",
    "title": "吸血鬼桌遊店長的晚餐",
    "triggerText": "店內吊燈驟暗，穿著燕尾服的加班店長露出一對可愛卻尖銳的虎牙：「今天的茶水費，用血來付吧。」 牆上每一副桌遊盒子裡都傳出低語，理智正在一格一格流失。",
    "secondaryNpcs": [
      {
        "npcId": "overtime_boss",
        "floor": "upper",
        "x": 0,
        "y": 0
      },
      {
        "npcId": "ghost_clerk",
        "floor": "basement",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "暗夜公關助手",
      "story": "店長承諾只要幫忙引來足夠客人，就把絕版木盒送給你。",
      "objective": "【v3.0 精神對決・免儀式直戰】遇到生存者即可直接發起「精神攻擊」（差值 |攻−守| 無上限扣除敗方精神刻度至 💀），將生存者逼入崩潰或撐過限時即獲勝！",
      "specialRule": "【v3.5 專屬機制：🦠 感染同化】替生存者疊加感染層數（上限 4），每層減弱檢定骰數（最多 -3）。\n每當店長對生存者造成傷害，你可為自己恢復 1 點體力。",
      "flavorObjective": "協助店長吸取能量，直到生存者全數倒下或理智歸零。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 🦠 感染同化 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "大蒜麵包獵人",
      "story": "幸好昨天買的蒜香麵包還沒吃完，快把蒸氣百葉窗拉開！",
      "objective": "【v3.0 精神對決・免儀式直戰】無須前置檢定！同格即可發起「精神攻擊」（雙方擲理智骰，敗方自選扣減差值 |攻−守| 格精神刻度至 💀）。完成階段①整備後可獲得鎮魂加成反制叛徒！",
      "specialRule": "【v3.5 專屬機制：🦠 感染同化】替生存者疊加感染層數（上限 4），每層減弱檢定骰數（最多 -3）。\n處於陽光房間時，吸血鬼店長的所有攻擊檢定承受 -2 懲罰。",
      "flavorObjective": "完成 2 次力量檢定（目標 5+）拉開窗簾引入陽光，並擊敗店長（檢定目標 6+）。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 🦠 感染同化。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "might",
      "survivorRollTarget": 4,
      "survivorGoal": 11,
      "survivorActionLabel": "推進解除（力量）",
      "traitorStat": "sanity",
      "traitorRollTarget": 4,
      "traitorGoal": 5,
      "traitorActionLabel": "推進作祟（理智）",
      "roundLimit": null,
      "traitorDiceBonus": 1
    },
    "phaseConfig": {
      "archetype": "mental_curse",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 11,
      "survivor": {
        "prepStat": "might",
        "phase2Stat": "might",
        "relicName": "鎮魂羅盤",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 8,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "sanity",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "mental",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 3
      }
    },
    "ffa": false,
    "hauntFamily": "sanity_duel",
    "hauntFamilyLabel": "🌀 精神對決本",
    "combatType": "mental",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "spreadInfection",
    "specialMechanicLabel": "🦠 感染同化",
    "specialMechanicDesc": "替生存者疊加感染層數（上限 4），每層減弱檢定骰數（最多 -3）。",
    "storyTwist": "牆上每一副桌遊盒子裡都傳出低語，理智正在一格一格流失。",
    "balanceConfig": {
      "traitorBonusDice": 1,
      "survivorGoal": 5,
      "survivorCheckDC": 5,
      "traitorEngageChance": 0.65,
      "mechCooldown": 1,
      "hazardClearDC": 3,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "避開毒霧房並維持理智",
        "step2": "同格發起精神對抗（差值扣精神至 💀）",
        "step3": "逼瘋叛徒或完成淨化目標即獲勝"
      },
      "traitor": {
        "step1": "散佈詛咒毒霧壓縮活動區",
        "step2": "同格發起精神攻擊壓制低理智者",
        "step3": "讓生存者精神歸零即獲勝"
      }
    }
  },
  {
    "id": "haunt_19",
    "linkedCharacterId": "p1",
    "title": "月圓之夜狼人殺成真",
    "triggerText": "天窗外一輪大圓月亮起，某位玩家突然打了一個超響的噴嚏，耳朵毛茸茸地冒了出來。 地板下的銅管突然爆出滾燙白煙，整間小屋變成密室獵場。",
    "secondaryNpcs": [
      {
        "npcId": "shop_dog",
        "floor": "ground",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "狼人陣營領袖",
      "story": "既然每次玩狼人殺都被第一個投出去，不如直接動用利爪。",
      "objective": "【v3.0 獵殺肉搏・免儀式直戰】無須等待儀式！只要與生存者同格即可立即發起「力量戰鬥」（叛徒享戰鬥加成，差值 |攻−守| 無上限扣除敗方肉體刻度至 💀），擊殺生存者或拖過限時即獲勝！",
      "specialRule": "【v3.5 專屬機制：🐙 長出觸手】在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。\n你每回合的力量與速度檢定皆獲得 +1 加成。",
      "flavorObjective": "感染或擊倒 2 名生存者，讓全店迎來毛茸茸的新秩序。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 🐙 長出觸手 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "銀幣鑄造小隊",
      "story": "快把櫃檯的紀念銀幣熔成蒸氣護符，但小心別傷到無辜的年糕！",
      "objective": "【v3.0 獵殺肉搏・免儀式直戰】無須前置檢定！與叛徒或反派 NPC 同格即可直接發起「力量戰鬥」（雙方擲力量骰，敗方自選扣減差值 |攻−守| 格肉體刻度至 💀）。同時完成階段①整備可解鎖弱點聖物強化反擊！",
      "specialRule": "【v3.5 專屬機制：🐙 長出觸手】在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。\n與年糕同房時，玩家對狼人的理智檢定獲得 +1 加成。",
      "flavorObjective": "收集銀幣並完成 2 次知識檢定（目標 5+）製作銀製鈴鐺，壓制狼人（目標 6+）。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 🐙 長出觸手。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "knowledge",
      "survivorRollTarget": 5,
      "survivorGoal": 7,
      "survivorActionLabel": "推進解除（知識）",
      "traitorStat": "knowledge",
      "traitorRollTarget": 5,
      "traitorGoal": 4,
      "traitorActionLabel": "推進作祟（知識）",
      "roundLimit": null,
      "traitorDiceBonus": 1
    },
    "phaseConfig": {
      "archetype": "mental_curse",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 11,
      "survivor": {
        "prepStat": "knowledge",
        "phase2Stat": "knowledge",
        "relicName": "鎮魂羅盤",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 8,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "knowledge",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "mental",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 3
      }
    },
    "ffa": false,
    "hauntFamily": "hunt_combat",
    "hauntFamilyLabel": "🐺 獵殺肉搏本",
    "combatType": "physical",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "spawnTentacle",
    "specialMechanicLabel": "🐙 長出觸手",
    "specialMechanicDesc": "在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。",
    "storyTwist": "地板下的銅管突然爆出滾燙白煙，整間小屋變成密室獵場。",
    "balanceConfig": {
      "traitorBonusDice": 1,
      "survivorGoal": 5,
      "survivorCheckDC": 5,
      "traitorEngageChance": 0.65,
      "mechCooldown": 1,
      "hazardClearDC": 3,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "集結隊友並靠近叛徒",
        "step2": "同格發起力量戰鬥（差值扣肉體至 💀）",
        "step3": "擊倒叛徒或完成劇本目標即獲勝"
      },
      "traitor": {
        "step1": "鎖定落單或殘血生存者",
        "step2": "同格發起力量攻擊＋施放場地機制",
        "step3": "擊殺指定生存者數即獲勝"
      }
    }
  },
  {
    "id": "haunt_20",
    "linkedCharacterId": "p2",
    "title": "木乃伊退貨申請書",
    "triggerText": "地下室角落那箱標示「埃及古董桌遊」的箱子炸開，全身纏滿衛生紙的木乃伊氣沖沖要求全額退費。 警報大作，沒有人可以相信別人——每個人都只想第一個活著出去。",
    "secondaryNpcs": [
      {
        "npcId": "overtime_boss",
        "floor": "basement",
        "x": 0,
        "y": 0
      },
      {
        "npcId": "rule_golem",
        "floor": "ground",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "生存大逃殺｜各自為戰",
      "story": "只要把客人推出去頂罪，你就不用自己掏錢退給木乃伊了。",
      "objective": "【v3.0 互相殘殺・半數存活】各自為戰！與任意其他存活玩家同格即可直接發起「力量戰鬥」或「精神攻擊」（差值 |攻−守| 無上限扣刻度至 💀），存活人數降至一半（向上取整）時倖存者獲勝！",
      "specialRule": "【v3.5 專屬機制：🐙 長出觸手】在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。\n你可以消耗 1 次行動指派規則石像阻擋出口。",
      "flavorObjective": "讓木乃伊抓到並纏繞所有生存者，使其失去行動能力。",
      "winRule": "無固定叛徒，生存者之間可直接發起對抗！"
    },
    "survivorGuide": {
      "roleTitle": "生存大逃殺｜各自為戰",
      "story": "冷靜查出這箱桌遊的收據和缺件清單，講道理才是王道！",
      "objective": "【v3.0 互相殘殺・半數存活】各自為戰！與任意其他存活玩家同格即可直接發起「力量戰鬥」或「精神攻擊」（差值 |攻−守| 無上限扣刻度至 💀），存活人數降至一半（向上取整）時倖存者獲勝！",
      "specialRule": "【v3.5 專屬機制：🐙 長出觸手】在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。\n免疫木乃伊第一次攻擊，只要你主動出示任一張線索卡。",
      "flavorObjective": "找到原始收據並完成 2 次知識檢定（目標 5+）完成合法退貨封印木乃伊。",
      "winRule": "各自為戰！成為最後存活的贏家或率先達成目標，小心 🐙 長出觸手 縮圈壓迫。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "knowledge",
      "survivorRollTarget": 4,
      "survivorGoal": 11,
      "survivorActionLabel": "推進解除（知識）",
      "traitorStat": "speed",
      "traitorRollTarget": 4,
      "traitorGoal": 5,
      "traitorActionLabel": "推進作祟（速度）",
      "roundLimit": null,
      "traitorDiceBonus": 1
    },
    "phaseConfig": {
      "archetype": "free_for_all",
      "coop": false,
      "ffa": true,
      "allowSameRoundTransition": false,
      "roundLimit": 12,
      "survivor": {
        "prepStat": "knowledge",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "relicName": "奪命殘頁",
        "phase2Stat": "might",
        "phase2Goal": 2,
        "phase2Target": 4,
        "phase2PerRoundCap": 1,
        "phase2BonusDice": 2
      },
      "traitor": null
    },
    "ffa": true,
    "hauntFamily": "free_for_all",
    "hauntFamilyLabel": "⚔️ 互相殘殺本",
    "combatType": "physical",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "spawnTentacle",
    "specialMechanicLabel": "🐙 長出觸手",
    "specialMechanicDesc": "在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。",
    "storyTwist": "警報大作，沒有人可以相信別人——每個人都只想第一個活著出去。",
    "balanceConfig": {
      "traitorBonusDice": 0,
      "survivorGoal": 1,
      "survivorCheckDC": 4,
      "traitorEngageChance": 1,
      "mechCooldown": 2,
      "hazardClearDC": 4,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "搶佔資源並提防身邊隊友",
        "step2": "善用嘲諷挑釁與同格戰鬥奪取優勢",
        "step3": "成為最後 1 位存活者獨贏"
      },
      "traitor": {
        "step1": "各自為戰，沒有固定叛徒！",
        "step2": "誰先倒下誰就出局",
        "step3": "最後站著的人獨得勝利"
      }
    }
  },
  {
    "id": "haunt_21",
    "linkedCharacterId": "p3",
    "title": "科學怪人的拼裝桌遊機",
    "triggerText": "閃電劈中屋頂的銅線避雷針，用報廢桌遊零件拼起來的規則石像眨著燈泡眼站了起來！ 祭壇周圍的黃銅符文亮起暗紅光芒，每拖一回合儀式就更難阻擋。",
    "secondaryNpcs": [
      {
        "npcId": "rule_golem",
        "floor": "basement",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "瘋狂桌遊改造師",
      "story": "這是全世界最強大的自動發牌機器人，只是脾氣稍微暴躁了一點。",
      "objective": "【v3.0 儀式驅魔】在生存者完成驅魔前，主動同格發起對抗戰鬥擊潰關鍵人員或拖延至限時結束！",
      "specialRule": "【v3.5 專屬機制：🐙 長出觸手】在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。\n只要在地下室，你就能每回合為規則石像恢復 1 點耐久。",
      "flavorObjective": "引導拼裝巨人擊倒 2 名生存者，完成機器人測試報告。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 🐙 長出觸手 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "絕緣橡膠先鋒隊",
      "story": "牠怕水也怕靜電，快用乾燥的桌遊說明書擋住電弧！",
      "objective": "【v3.0 儀式驅魔】經典兩階段：蒐集齊儀式組件／整備後，前往目標地點進行驅魔檢定；中途遇敵可隨時同格發起對抗戰鬥！",
      "specialRule": "【v3.5 專屬機制：🐙 長出觸手】在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。\n攜帶紙本說明書或木質道具時，受電擊傷害減免 1 點。",
      "flavorObjective": "完成 2 次速度檢定（目標 5+）誘使巨人觸電，並完成 1 次知識檢定（目標 5+）拆解核心。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 🐙 長出觸手。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "speed",
      "survivorRollTarget": 4,
      "survivorGoal": 12,
      "survivorActionLabel": "推進解除（速度）",
      "traitorStat": "might",
      "traitorRollTarget": 4,
      "traitorGoal": 6,
      "traitorActionLabel": "推進作祟（力量）",
      "roundLimit": null,
      "traitorDiceBonus": 2
    },
    "phaseConfig": {
      "archetype": "physical_brawl",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 11,
      "survivor": {
        "prepStat": "speed",
        "phase2Stat": "speed",
        "relicName": "破甲聖物",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 8,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "might",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "physical",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 2
      }
    },
    "ffa": false,
    "hauntFamily": "ritual_banish",
    "hauntFamilyLabel": "🕯️ 儀式驅魔本",
    "combatType": "mental",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "spawnTentacle",
    "specialMechanicLabel": "🐙 長出觸手",
    "specialMechanicDesc": "在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。",
    "storyTwist": "祭壇周圍的黃銅符文亮起暗紅光芒，每拖一回合儀式就更難阻擋。",
    "balanceConfig": {
      "traitorBonusDice": 1,
      "survivorGoal": 5,
      "survivorCheckDC": 5,
      "traitorEngageChance": 0.65,
      "mechCooldown": 2,
      "hazardClearDC": 4,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "按順序蒐集 2 條聖物線索",
        "step2": "前往祭壇房間祝聖並執行驅魔",
        "step3": "完成驅魔儀式即刻獲勝"
      },
      "traitor": {
        "step1": "提前埋伏在祭壇或目標房",
        "step2": "褻瀆儀式現場或擊倒持物者",
        "step3": "破壞儀式或殺光生存者即獲勝"
      }
    }
  },
  {
    "id": "haunt_22",
    "linkedCharacterId": "p4",
    "title": "迷你飛碟降臨吧檯",
    "triggerText": "天花板的蒸氣抽油煙機冒出紫光，一群戴著觸角安全帽的迷你外星人正用吸管吸光所有的珍奶。 地板下的銅管突然爆出滾燙白煙，整間小屋變成密室獵場。",
    "secondaryNpcs": [
      {
        "npcId": "snack_gremlin",
        "floor": "upper",
        "x": 0,
        "y": 0
      },
      {
        "npcId": "missing_meeple",
        "floor": "ground",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "星際觀光導遊",
      "story": "你答應外星訪客只要帶他們抓回兩個樣本，就送你一台反重力滑板。",
      "objective": "【v3.0 獵殺肉搏・免儀式直戰】無須等待儀式！只要與生存者同格即可立即發起「力量戰鬥」（叛徒享戰鬥加成，差值 |攻−守| 無上限扣除敗方肉體刻度至 💀），擊殺生存者或拖過限時即獲勝！",
      "specialRule": "【v3.5 專屬機制：🔒 封鎖出口】封鎖房間門鎖，生存者進出須先破鎖檢定或承受拖延。\n每回合可消耗 1 次行動使用光束將目標拉近 1 格。",
      "flavorObjective": "將 2 名生存者傳送進吧檯飛碟，完成星際採集任務。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 🔒 封鎖出口 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "錫箔帽抵抗軍",
      "story": "戴上用餅乾包裝折成的帽子，干擾他們的雷達訊號！",
      "objective": "【v3.0 獵殺肉搏・免儀式直戰】無須前置檢定！與叛徒或反派 NPC 同格即可直接發起「力量戰鬥」（雙方擲力量骰，敗方自選扣減差值 |攻−守| 格肉體刻度至 💀）。同時完成階段①整備可解鎖弱點聖物強化反擊！",
      "specialRule": "【v3.5 專屬機制：🔒 封鎖出口】封鎖房間門鎖，生存者進出須先破鎖檢定或承受拖延。\n戴上錫箔帽後，免疫外星人造成的首次理智檢定懲罰。",
      "flavorObjective": "收集 2 個天線零件並完成 2 次知識檢定（目標 5+）逼退飛碟。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 🔒 封鎖出口。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "knowledge",
      "survivorRollTarget": 4,
      "survivorGoal": 10,
      "survivorActionLabel": "推進解除（知識）",
      "traitorStat": "sanity",
      "traitorRollTarget": 4,
      "traitorGoal": 5,
      "traitorActionLabel": "推進作祟（理智）",
      "roundLimit": null,
      "traitorDiceBonus": 2
    },
    "phaseConfig": {
      "archetype": "mental_curse",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 11,
      "survivor": {
        "prepStat": "knowledge",
        "phase2Stat": "knowledge",
        "relicName": "鎮魂羅盤",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 8,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "sanity",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "mental",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 3
      }
    },
    "ffa": false,
    "hauntFamily": "hunt_combat",
    "hauntFamilyLabel": "🐺 獵殺肉搏本",
    "combatType": "physical",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "lockExit",
    "specialMechanicLabel": "🔒 封鎖出口",
    "specialMechanicDesc": "封鎖房間門鎖，生存者進出須先破鎖檢定或承受拖延。",
    "storyTwist": "地板下的銅管突然爆出滾燙白煙，整間小屋變成密室獵場。",
    "balanceConfig": {
      "traitorBonusDice": 1,
      "survivorGoal": 7,
      "survivorCheckDC": 5,
      "traitorEngageChance": 0.8,
      "mechCooldown": 2,
      "hazardClearDC": 4,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "集結隊友並靠近叛徒",
        "step2": "同格發起力量戰鬥（差值扣肉體至 💀）",
        "step3": "擊倒叛徒或完成劇本目標即獲勝"
      },
      "traitor": {
        "step1": "鎖定落單或殘血生存者",
        "step2": "同格發起力量攻擊＋施放場地機制",
        "step3": "擊殺指定生存者數即獲勝"
      }
    }
  },
  {
    "id": "haunt_23",
    "linkedCharacterId": "p5",
    "title": "毛茸茸大蜘蛛織網記",
    "triggerText": "樓梯扶手被滿滿的亮晶晶絲線封住，一隻披著蒸氣圍裙的大蜘蛛正優雅地泡茶。 牆上每一副桌遊盒子裡都傳出低語，理智正在一格一格流失。",
    "secondaryNpcs": [
      {
        "npcId": "ghost_clerk",
        "floor": "upper",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "絲線編織狂人",
      "story": "這些蜘蛛絲超適合做限量桌遊收納袋，大家別亂動快來量尺寸！",
      "objective": "【v3.0 精神對決・免儀式直戰】遇到生存者即可直接發起「精神攻擊」（差值 |攻−守| 無上限扣除敗方精神刻度至 💀），將生存者逼入崩潰或撐過限時即獲勝！",
      "specialRule": "【v3.5 專屬機制：☠️ 詛咒毒霧】在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。\n你在有絲線的房間內，移動力額外 +1。",
      "flavorObjective": "用絲線困住所有生存者，讓他們無法移動超過 1 格並全數敗退。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 ☠️ 詛咒毒霧 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "蒸氣熨斗清障隊",
      "story": "雖然這隻蜘蛛很有禮貌，但誰想被包成巨型蠶繭啊！",
      "objective": "【v3.0 精神對決・免儀式直戰】無須前置檢定！同格即可發起「精神攻擊」（雙方擲理智骰，敗方自選扣減差值 |攻−守| 格精神刻度至 💀）。完成階段①整備後可獲得鎮魂加成反制叛徒！",
      "specialRule": "【v3.5 專屬機制：☠️ 詛咒毒霧】在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。\n與隊友相鄰時，幫助掙脫蛛網的檢定獲得 +1 加成。",
      "flavorObjective": "取得高溫蒸氣槍並在樓上完成 2 次力量檢定（目標 5+）剪斷主網。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 ☠️ 詛咒毒霧。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "might",
      "survivorRollTarget": 4,
      "survivorGoal": 10,
      "survivorActionLabel": "推進解除（力量）",
      "traitorStat": "knowledge",
      "traitorRollTarget": 4,
      "traitorGoal": 5,
      "traitorActionLabel": "推進作祟（知識）",
      "roundLimit": null,
      "traitorDiceBonus": 2
    },
    "phaseConfig": {
      "archetype": "mental_curse",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 11,
      "survivor": {
        "prepStat": "might",
        "phase2Stat": "might",
        "relicName": "鎮魂羅盤",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 8,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "knowledge",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "mental",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 3
      }
    },
    "ffa": false,
    "hauntFamily": "sanity_duel",
    "hauntFamilyLabel": "🌀 精神對決本",
    "combatType": "mental",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "curseRoom",
    "specialMechanicLabel": "☠️ 詛咒毒霧",
    "specialMechanicDesc": "在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。",
    "storyTwist": "牆上每一副桌遊盒子裡都傳出低語，理智正在一格一格流失。",
    "balanceConfig": {
      "traitorBonusDice": 1,
      "survivorGoal": 6,
      "survivorCheckDC": 5,
      "traitorEngageChance": 0.9,
      "mechCooldown": 1,
      "hazardClearDC": 3,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "避開毒霧房並維持理智",
        "step2": "同格發起精神對抗（差值扣精神至 💀）",
        "step3": "逼瘋叛徒或完成淨化目標即獲勝"
      },
      "traitor": {
        "step1": "散佈詛咒毒霧壓縮活動區",
        "step2": "同格發起精神攻擊壓制低理智者",
        "step3": "讓生存者精神歸零即獲勝"
      }
    }
  },
  {
    "id": "haunt_24",
    "linkedCharacterId": "p6",
    "title": "閉店鈴響不停的迴圈",
    "triggerText": "櫃檯的老爺鐘剛敲到十一點五十九分，指針突然倒轉，所有人又回到原地聽到同樣的「歡迎光臨」。 小屋本身像是活過來了一樣，整間店的結構與機關同時失控！",
    "secondaryNpcs": [
      {
        "npcId": "ghost_clerk",
        "floor": "ground",
        "x": 0,
        "y": 0
      },
      {
        "npcId": "overtime_boss",
        "floor": "upper",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "協力隊員（本劇本無叛徒）",
      "story": "本局沒有叛徒！失控的發條懷錶把全店困進無限重開的夜晚。",
      "objective": "【無叛徒合作危機】本劇本沒有叛徒！請與所有玩家合作，在 6 輪內累計完成 15 次「協力速度檢定」（擲出 ≥ 4 點）。",
      "specialRule": "【v3.5 專屬機制：☠️ 詛咒毒霧】在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。\n每 2 回合所有玩家需強制退回上一回合所在房間。",
      "flavorObjective": "若 6 回合結束前未修正時間，全員將永遠留在開店打烊前的瞬間。",
      "winRule": "（本劇本為合作危機模式，無人類叛徒，由系統 AI 每回合驅動反派 NPC 與場地災害。）"
    },
    "survivorGuide": {
      "roleTitle": "修鐘時間旅人",
      "story": "快記住每回合的齒輪位置，一起把那隻倒著走的布穀鳥按住！",
      "objective": "【v3.0 高壓協力】無叛徒！AI 反派 NPC 每輪自動追擊並可發起對抗戰鬥；全隊在限時內完成整備與封印目標即全員獲勝！",
      "specialRule": "【v3.5 專屬機制：☠️ 詛咒毒霧】在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。\n每完成 1 處校正，倒數計時可額外延長 1 回合。",
      "flavorObjective": "在 3 個不同樓層分別完成 1 次知識或速度檢定（目標 5+）校正時鐘。",
      "winRule": "全員合作完成劇本階段目標（進度達標或擊退反派 NPC），且至少 1 位玩家存活。同時須應對 ☠️ 詛咒毒霧 環境威脅。"
    },
    "coop": true,
    "objectiveConfig": {
      "coop": true,
      "survivorStat": "speed",
      "survivorRollTarget": 4,
      "survivorGoal": 15,
      "survivorActionLabel": "協力速度檢定",
      "traitorStat": null,
      "traitorRollTarget": 4,
      "traitorGoal": 0,
      "traitorActionLabel": null,
      "roundLimit": 6,
      "traitorDiceBonus": 0
    },
    "phaseConfig": {
      "archetype": "coop_crisis",
      "coop": true,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 8,
      "survivor": {
        "prepStat": "speed",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "relicName": "鎮店封印契印",
        "phase2Stat": "speed",
        "phase2Goal": 5,
        "phase2Target": 5,
        "phase2PerRoundCap": 1,
        "phase2BonusDice": 0
      },
      "traitor": null
    },
    "ffa": false,
    "hauntFamily": "coop_crisis",
    "hauntFamilyLabel": "🤝 協力災難本",
    "combatType": "physical",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "curseRoom",
    "specialMechanicLabel": "☠️ 詛咒毒霧",
    "specialMechanicDesc": "在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。",
    "storyTwist": "小屋本身像是活過來了一樣，整間店的結構與機關同時失控！",
    "balanceConfig": {
      "traitorBonusDice": 0,
      "survivorGoal": 5,
      "survivorCheckDC": 5,
      "traitorEngageChance": 0,
      "mechCooldown": 2,
      "hazardClearDC": 4,
      "villainAttacksPerRound": 2,
      "villainHitChance": 0.55
    },
    "stepGuide": {
      "survivor": {
        "step1": "分工處理每 2 回合自動生成的災害",
        "step2": "攜手救回／啟動目標節點並互相助拳",
        "step3": "倒數歸零前完成目標全員生還"
      },
      "traitor": {
        "step1": "（協力災難本：由系統 AI 驅動）",
        "step2": "每 2 回合自動生成災害與反派追擊",
        "step3": "若全員倒下或超時則危機獲勝"
      }
    }
  },
  {
    "id": "haunt_25",
    "linkedCharacterId": "p1",
    "title": "午夜茶會女巫詛咒",
    "triggerText": "吧檯的茶壺自動冒出粉紅泡泡，空氣中飄著肉桂香，喝了一口的人立刻開始學青蛙呱呱叫。 大門外的街道消失在濃霧中，齒輪門栓發出刺耳的閉鎖聲。",
    "secondaryNpcs": [
      {
        "npcId": "snack_gremlin",
        "floor": "ground",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "香料茶壺女巫",
      "story": "誰叫他們不點店裡的招牌花草茶，變成青蛙正好幫忙抓蚊子！",
      "objective": "【v3.0 大逃亡】追擊並同格發起對抗戰鬥拖住生存者，在限時內讓生存者來不及逃出或倒下至 💀 即獲勝！",
      "specialRule": "【v3.5 專屬機制：🔒 封鎖出口】封鎖房間門鎖，生存者進出須先破鎖檢定或承受拖延。\n只要茶壺還在沸騰，你的攻擊檢定額外獲得 +1。",
      "flavorObjective": "將 3 名生存者變成青蛙（累積 3 次理智檢定失敗）。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 🔒 封鎖出口 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "解藥沖泡實習生",
      "story": "快找薄荷葉和檸檬汽水，趕緊在大家長出蹼之前沖出解藥！",
      "objective": "【v3.0 大逃亡】災難每輪擴散！不必殺死叛徒，只要搶先完成逃生準備並通過出口檢定即可逃出生天；遭遇叛徒同格時仍可發起對抗戰鬥掩護隊友！",
      "specialRule": "【v3.5 專屬機制：🔒 封鎖出口】封鎖房間門鎖，生存者進出須先破鎖檢定或承受拖延。\n變成青蛙的玩家仍可移動，但改用速度檢定跳躍 2 格逃跑。",
      "flavorObjective": "收集 2 份茶飲材料並在吧檯完成知識檢定（目標 5+）倒掉詛咒茶壺。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 🔒 封鎖出口。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "knowledge",
      "survivorRollTarget": 4,
      "survivorGoal": 11,
      "survivorActionLabel": "推進解除（知識）",
      "traitorStat": "sanity",
      "traitorRollTarget": 4,
      "traitorGoal": 5,
      "traitorActionLabel": "推進作祟（理智）",
      "roundLimit": null,
      "traitorDiceBonus": 1
    },
    "phaseConfig": {
      "archetype": "mental_curse",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 11,
      "survivor": {
        "prepStat": "knowledge",
        "phase2Stat": "knowledge",
        "relicName": "鎮魂羅盤",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 8,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "sanity",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "mental",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 3
      }
    },
    "ffa": false,
    "hauntFamily": "escape_house",
    "hauntFamilyLabel": "🏃 大逃亡本",
    "combatType": "physical",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "lockExit",
    "specialMechanicLabel": "🔒 封鎖出口",
    "specialMechanicDesc": "封鎖房間門鎖，生存者進出須先破鎖檢定或承受拖延。",
    "storyTwist": "大門外的街道消失在濃霧中，齒輪門栓發出刺耳的閉鎖聲。",
    "balanceConfig": {
      "traitorBonusDice": 1,
      "survivorGoal": 7,
      "survivorCheckDC": 5,
      "traitorEngageChance": 0.9,
      "mechCooldown": 2,
      "hazardClearDC": 4,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "搜齊逃生關鍵線索／鑰匙",
        "step2": "避開崩塌與鎖門衝向一樓玄關 (0,0)",
        "step3": "帶出鑰匙或達標逃脫即獲勝"
      },
      "traitor": {
        "step1": "卡死玄關或關鍵通道",
        "step2": "發動封鎖出口／房間崩塌拖延",
        "step3": "在全員逃脫前擊倒或拖過限時"
      }
    }
  },
  {
    "id": "haunt_26",
    "linkedCharacterId": "p2",
    "title": "真假隊友大風吹",
    "triggerText": "停電十秒後燈光恢復，你發現剛才站在門口的隊友居然多出一條會晃的機械尾巴。 祭壇周圍的黃銅符文亮起暗紅光芒，每拖一回合儀式就更難阻擋。",
    "secondaryNpcs": [
      {
        "npcId": "missing_meeple",
        "floor": "upper",
        "x": 0,
        "y": 0
      },
      {
        "npcId": "rule_golem",
        "floor": "basement",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "偽裝變形魔",
      "story": "只要模仿大家說「我先擲骰」，就沒人會發現你是冒牌貨。",
      "objective": "【v3.0 儀式驅魔】在生存者完成驅魔前，主動同格發起對抗戰鬥擊潰關鍵人員或拖延至限時結束！",
      "specialRule": "【v3.5 專屬機制：☠️ 詛咒毒霧】在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。\n在被成功檢驗身分前，生存者無法主動對你發動力量攻擊。",
      "flavorObjective": "在身分被完全揭穿前，悄悄擊倒 2 名生存者。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 ☠️ 詛咒毒霧 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "暗號驗證小組",
      "story": "快問他昨天晚餐吃了什麼，機械尾巴是不會說謊的！",
      "objective": "【v3.0 儀式驅魔】經典兩階段：蒐集齊儀式組件／整備後，前往目標地點進行驅魔檢定；中途遇敵可隨時同格發起對抗戰鬥！",
      "specialRule": "【v3.5 專屬機制：☠️ 詛咒毒霧】在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。\n每次成功驗證 1 條暗號，所有生存者對叛徒獲得 +1 檢定加成。",
      "flavorObjective": "完成 2 次理智檢定（目標 4+）拆穿偽裝，再擊敗冒牌貨（目標 6+）。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 ☠️ 詛咒毒霧。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "sanity",
      "survivorRollTarget": 5,
      "survivorGoal": 7,
      "survivorActionLabel": "推進解除（理智）",
      "traitorStat": "sanity",
      "traitorRollTarget": 5,
      "traitorGoal": 4,
      "traitorActionLabel": "推進作祟（理智）",
      "roundLimit": null,
      "traitorDiceBonus": 1
    },
    "phaseConfig": {
      "archetype": "mental_curse",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 11,
      "survivor": {
        "prepStat": "sanity",
        "phase2Stat": "sanity",
        "relicName": "鎮魂羅盤",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 8,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "sanity",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "mental",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 3
      }
    },
    "ffa": false,
    "hauntFamily": "ritual_banish",
    "hauntFamilyLabel": "🕯️ 儀式驅魔本",
    "combatType": "mental",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "curseRoom",
    "specialMechanicLabel": "☠️ 詛咒毒霧",
    "specialMechanicDesc": "在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。",
    "storyTwist": "祭壇周圍的黃銅符文亮起暗紅光芒，每拖一回合儀式就更難阻擋。",
    "balanceConfig": {
      "traitorBonusDice": 2,
      "survivorGoal": 4,
      "survivorCheckDC": 5,
      "traitorEngageChance": 0.8,
      "mechCooldown": 1,
      "hazardClearDC": 3,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "按順序蒐集 2 條聖物線索",
        "step2": "前往祭壇房間祝聖並執行驅魔",
        "step3": "完成驅魔儀式即刻獲勝"
      },
      "traitor": {
        "step1": "提前埋伏在祭壇或目標房",
        "step2": "褻瀆儀式現場或擊倒持物者",
        "step3": "破壞儀式或殺光生存者即獲勝"
      }
    }
  },
  {
    "id": "haunt_27",
    "linkedCharacterId": "p3",
    "title": "地下室的沉睡巨獸",
    "triggerText": "地板傳來規律的「呼嚕——轟隆」震動，一隻愛睡覺的蒸氣軟泥巨獸把整排地下室書架當成枕頭。 地板下的銅管突然爆出滾燙白煙，整間小屋變成密室獵場。",
    "secondaryNpcs": [
      {
        "npcId": "rule_golem",
        "floor": "basement",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "敲鑼叫醒惡作劇者",
      "story": "你想看看這隻號稱睡了百年的大傢伙，起床氣到底有多驚人。",
      "objective": "【v3.0 獵殺肉搏・免儀式直戰】無須等待儀式！只要與生存者同格即可立即發起「力量戰鬥」（叛徒享戰鬥加成，差值 |攻−守| 無上限扣除敗方肉體刻度至 💀），擊殺生存者或拖過限時即獲勝！",
      "specialRule": "【v3.5 專屬機制：🐙 長出觸手】在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。\n你可以每回合免費敲擊蒸氣管一次，使巨獸憤怒值 +1。",
      "flavorObjective": "持續吵醒巨獸並引導牠衝撞 2 名生存者出局。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 🐙 長出觸手 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "躡手躡腳搖籃曲隊",
      "story": "噓！別踩到吱吱作響的木板，快把超大號抱枕丟進去哄牠繼續睡。",
      "objective": "【v3.0 獵殺肉搏・免儀式直戰】無須前置檢定！與叛徒或反派 NPC 同格即可直接發起「力量戰鬥」（雙方擲力量骰，敗方自選扣減差值 |攻−守| 格肉體刻度至 💀）。同時完成階段①整備可解鎖弱點聖物強化反擊！",
      "specialRule": "【v3.5 專屬機制：🐙 長出觸手】在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。\n在地下室行走時若只移動 1 格，可免除驚動巨獸的檢定。",
      "flavorObjective": "完成 2 次速度或理智檢定（目標 5+）輕輕關閉地下室隔音門。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 🐙 長出觸手。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "speed",
      "survivorRollTarget": 4,
      "survivorGoal": 12,
      "survivorActionLabel": "推進解除（速度）",
      "traitorStat": "speed",
      "traitorRollTarget": 4,
      "traitorGoal": 6,
      "traitorActionLabel": "推進作祟（速度）",
      "roundLimit": null,
      "traitorDiceBonus": 2
    },
    "phaseConfig": {
      "archetype": "speed_chase",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 10,
      "survivor": {
        "prepStat": "speed",
        "phase2Stat": "speed",
        "relicName": "降速錨鏈",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 7,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "speed",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "physical",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 2
      }
    },
    "ffa": false,
    "hauntFamily": "hunt_combat",
    "hauntFamilyLabel": "🐺 獵殺肉搏本",
    "combatType": "physical",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "spawnTentacle",
    "specialMechanicLabel": "🐙 長出觸手",
    "specialMechanicDesc": "在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。",
    "storyTwist": "地板下的銅管突然爆出滾燙白煙，整間小屋變成密室獵場。",
    "balanceConfig": {
      "traitorBonusDice": 1,
      "survivorGoal": 5,
      "survivorCheckDC": 5,
      "traitorEngageChance": 0.8,
      "mechCooldown": 2,
      "hazardClearDC": 4,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "集結隊友並靠近叛徒",
        "step2": "同格發起力量戰鬥（差值扣肉體至 💀）",
        "step3": "擊倒叛徒或完成劇本目標即獲勝"
      },
      "traitor": {
        "step1": "鎖定落單或殘血生存者",
        "step2": "同格發起力量攻擊＋施放場地機制",
        "step3": "擊殺指定生存者數即獲勝"
      }
    }
  },
  {
    "id": "haunt_28",
    "linkedCharacterId": "p4",
    "title": "鬼新娘的桌遊約定",
    "triggerText": "樓上儲藏室飄出一襲發光的蕾絲婚紗，幽靈小姐含淚說：「你答應過要陪我玩完這局卡坦島的！」 牆上每一副桌遊盒子裡都傳出低語，理智正在一格一格流失。",
    "secondaryNpcs": [
      {
        "npcId": "ghost_clerk",
        "floor": "upper",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "熱心證婚司儀",
      "story": "你覺得幫她挑一位生存者當永久牌友，是件既浪漫又省事的好事。",
      "objective": "【v3.0 精神對決・免儀式直戰】遇到生存者即可直接發起「精神攻擊」（差值 |攻−守| 無上限扣除敗方精神刻度至 💀），將生存者逼入崩潰或撐過限時即獲勝！",
      "specialRule": "【v3.5 專屬機制：🦠 感染同化】替生存者疊加感染層數（上限 4），每層減弱檢定骰數（最多 -3）。\n你可消耗 1 次行動替新娘拉近與目標之間 1 格的距離。",
      "flavorObjective": "讓幽靈新娘成功捕獲 1 名指定生存者或讓全員理智歸零。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 🦠 感染同化 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "悔婚逃跑親友團",
      "story": "不是不陪妳玩，是真的要趕末班車啊！快找出遺失的木頭資源卡！",
      "objective": "【v3.0 精神對決・免儀式直戰】無須前置檢定！同格即可發起「精神攻擊」（雙方擲理智骰，敗方自選扣減差值 |攻−守| 格精神刻度至 💀）。完成階段①整備後可獲得鎮魂加成反制叛徒！",
      "specialRule": "【v3.5 專屬機制：🦠 感染同化】替生存者疊加感染層數（上限 4），每層減弱檢定骰數（最多 -3）。\n將道具交給鬼新娘時，本回合免受任何幽靈攻擊。",
      "flavorObjective": "幫她找回 2 顆遺失的六面骰並完成理智檢定（目標 5+）讓她安心謝幕。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 🦠 感染同化。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "sanity",
      "survivorRollTarget": 5,
      "survivorGoal": 7,
      "survivorActionLabel": "推進解除（理智）",
      "traitorStat": "sanity",
      "traitorRollTarget": 5,
      "traitorGoal": 4,
      "traitorActionLabel": "推進作祟（理智）",
      "roundLimit": null,
      "traitorDiceBonus": 1
    },
    "phaseConfig": {
      "archetype": "mental_curse",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 11,
      "survivor": {
        "prepStat": "sanity",
        "phase2Stat": "sanity",
        "relicName": "鎮魂羅盤",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 8,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "sanity",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "mental",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 3
      }
    },
    "ffa": false,
    "hauntFamily": "sanity_duel",
    "hauntFamilyLabel": "🌀 精神對決本",
    "combatType": "mental",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "spreadInfection",
    "specialMechanicLabel": "🦠 感染同化",
    "specialMechanicDesc": "替生存者疊加感染層數（上限 4），每層減弱檢定骰數（最多 -3）。",
    "storyTwist": "牆上每一副桌遊盒子裡都傳出低語，理智正在一格一格流失。",
    "balanceConfig": {
      "traitorBonusDice": 1,
      "survivorGoal": 7,
      "survivorCheckDC": 4,
      "traitorEngageChance": 0.8,
      "mechCooldown": 2,
      "hazardClearDC": 4,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "避開毒霧房並維持理智",
        "step2": "同格發起精神對抗（差值扣精神至 💀）",
        "step3": "逼瘋叛徒或完成淨化目標即獲勝"
      },
      "traitor": {
        "step1": "散佈詛咒毒霧壓縮活動區",
        "step2": "同格發起精神攻擊壓制低理智者",
        "step3": "讓生存者精神歸零即獲勝"
      }
    }
  },
  {
    "id": "haunt_29",
    "linkedCharacterId": "p5",
    "title": "失控的磁力骰塔",
    "triggerText": "櫃檯上的黃銅骰塔突然開啟超高磁力，鑰匙、鐵盒、連同你的皮帶扣都被猛力吸過去貼在牆上。 空氣裡飄滿螢光孢子與黏膩機油，觸碰者將逐漸被同化。",
    "secondaryNpcs": [
      {
        "npcId": "rule_golem",
        "floor": "ground",
        "x": 0,
        "y": 0
      },
      {
        "npcId": "missing_meeple",
        "floor": "upper",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "磁力實驗室主任",
      "story": "這樣就再也不用擔心骰子滾到沙發底下了，哪怕人也被吸在牆上。",
      "objective": "【v3.0 感染／同化】同格發起對抗戰鬥，透過差值傷害壓垮或同化生存者至 💀 即獲勝！",
      "specialRule": "【v3.5 專屬機制：🦠 感染同化】替生存者疊加感染層數（上限 4），每層減弱檢定骰數（最多 -3）。\n每回合開始時，距離骰塔 2 格內的金屬攜帶者會被拉近 1 格。",
      "flavorObjective": "利用磁力將所有生存者定身並使其體力或速度歸零。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 🦠 感染同化 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "木頭盾牌突擊隊",
      "story": "把身上所有鐵器丟掉，拿著木頭棋盤衝去拔掉磁力線圈！",
      "objective": "【v3.0 感染／同化】同格即可發起對抗戰鬥抵禦母體！在全員遭感染或覆滅前擊倒叛徒或完成淨化目標！",
      "specialRule": "【v3.5 專屬機制：🦠 感染同化】替生存者疊加感染層數（上限 4），每層減弱檢定骰數（最多 -3）。\n主動放下金屬道具的玩家，移動時不受磁力拉扯影響。",
      "flavorObjective": "完成 2 次力量檢定（目標 5+）拔除磁芯或逆轉磁場。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 🦠 感染同化。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "might",
      "survivorRollTarget": 4,
      "survivorGoal": 10,
      "survivorActionLabel": "推進解除（力量）",
      "traitorStat": "speed",
      "traitorRollTarget": 4,
      "traitorGoal": 5,
      "traitorActionLabel": "推進作祟（速度）",
      "roundLimit": null,
      "traitorDiceBonus": 2
    },
    "phaseConfig": {
      "archetype": "physical_brawl",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 11,
      "survivor": {
        "prepStat": "might",
        "phase2Stat": "might",
        "relicName": "破甲聖物",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 8,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "speed",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "physical",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 2
      }
    },
    "ffa": false,
    "hauntFamily": "infection_spread",
    "hauntFamilyLabel": "🦠 感染同化本",
    "combatType": "physical",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "spreadInfection",
    "specialMechanicLabel": "🦠 感染同化",
    "specialMechanicDesc": "替生存者疊加感染層數（上限 4），每層減弱檢定骰數（最多 -3）。",
    "storyTwist": "空氣裡飄滿螢光孢子與黏膩機油，觸碰者將逐漸被同化。",
    "balanceConfig": {
      "traitorBonusDice": 2,
      "survivorGoal": 4,
      "survivorCheckDC": 5,
      "traitorEngageChance": 0.65,
      "mechCooldown": 2,
      "hazardClearDC": 4,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "避免被貼身接觸並隨時消毒",
        "step2": "點「淨化/拆除」壓制層數並解鎖抗體",
        "step3": "啟動淨化抗體或清除感染源即獲勝"
      },
      "traitor": {
        "step1": "貼近健康生存者散播孢子",
        "step2": "疊滿 4/4 層感染逼對手倒戈變節",
        "step3": "讓生存者全數倒下或倒戈即獲勝"
      }
    }
  },
  {
    "id": "haunt_30",
    "linkedCharacterId": "p6",
    "title": "催眠八音盒派對",
    "triggerText": "天花板的音樂盒轉動起來，所有人眼神迷茫地開始排成一列跳起滑稽的蒸氣波爾卡舞。 大門外的街道消失在濃霧中，齒輪門栓發出刺耳的閉鎖聲。",
    "secondaryNpcs": [
      {
        "npcId": "ghost_clerk",
        "floor": "upper",
        "x": 0,
        "y": 0
      },
      {
        "npcId": "shop_dog",
        "floor": "ground",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "不睡覺的DJ店長",
      "story": "你戴著厚實的隔音耳罩，滿意地看著大家越跳越累。",
      "objective": "【v3.0 大逃亡】追擊並同格發起對抗戰鬥拖住生存者，在限時內讓生存者來不及逃出或倒下至 💀 即獲勝！",
      "specialRule": "【v3.5 專屬機制：💥 房間崩塌】震碎指定房間地板，進出須擲速度檢定，失敗扣 1 肉體。\n生存者在跳舞狀態下，每回合移動距離強制減少 1 格。",
      "flavorObjective": "讓音樂盒播放滿 5 回合，或使所有生存者體力歸零倒地。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 💥 房間崩塌 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "塞耳塞破壞小隊",
      "story": "這首歌超洗腦的！快去樓上把那顆一直響的發條擰斷！",
      "objective": "【v3.0 大逃亡】災難每輪擴散！不必殺死叛徒，只要搶先完成逃生準備並通過出口檢定即可逃出生天；遭遇叛徒同格時仍可發起對抗戰鬥掩護隊友！",
      "specialRule": "【v3.5 專屬機制：💥 房間崩塌】震碎指定房間地板，進出須擲速度檢定，失敗扣 1 肉體。\n聽到年糕吠叫時，相鄰玩家可自動解除 1 次催眠狀態。",
      "flavorObjective": "完成 2 次理智檢定（目標 4+）抵抗節奏，再完成 1 次力量檢定（目標 5+）關閉音樂盒。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 💥 房間崩塌。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "might",
      "survivorRollTarget": 4,
      "survivorGoal": 12,
      "survivorActionLabel": "推進解除（力量）",
      "traitorStat": "sanity",
      "traitorRollTarget": 4,
      "traitorGoal": 6,
      "traitorActionLabel": "推進作祟（理智）",
      "roundLimit": null,
      "traitorDiceBonus": 2
    },
    "phaseConfig": {
      "archetype": "mental_curse",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 11,
      "survivor": {
        "prepStat": "might",
        "phase2Stat": "might",
        "relicName": "鎮魂羅盤",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 8,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "sanity",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "mental",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 3
      }
    },
    "ffa": false,
    "hauntFamily": "escape_house",
    "hauntFamilyLabel": "🏃 大逃亡本",
    "combatType": "physical",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "collapseRoom",
    "specialMechanicLabel": "💥 房間崩塌",
    "specialMechanicDesc": "震碎指定房間地板，進出須擲速度檢定，失敗扣 1 肉體。",
    "storyTwist": "大門外的街道消失在濃霧中，齒輪門栓發出刺耳的閉鎖聲。",
    "balanceConfig": {
      "traitorBonusDice": 2,
      "survivorGoal": 6,
      "survivorCheckDC": 4,
      "traitorEngageChance": 0.8,
      "mechCooldown": 2,
      "hazardClearDC": 4,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "搜齊逃生關鍵線索／鑰匙",
        "step2": "避開崩塌與鎖門衝向一樓玄關 (0,0)",
        "step3": "帶出鑰匙或達標逃脫即獲勝"
      },
      "traitor": {
        "step1": "卡死玄關或關鍵通道",
        "step2": "發動封鎖出口／房間崩塌拖延",
        "step3": "在全員逃脫前擊倒或拖過限時"
      }
    }
  },
  {
    "id": "haunt_31",
    "linkedCharacterId": "p1",
    "title": "地下密室寶藏陷阱",
    "triggerText": "你踩開鬆動的地板，下面露出一箱發光的絕版金屬骰，但門口的鐵閘瞬間「哐當」落下。 祭壇周圍的黃銅符文亮起暗紅光芒，每拖一回合儀式就更難阻擋。",
    "secondaryNpcs": [
      {
        "npcId": "overtime_boss",
        "floor": "basement",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "獨吞寶箱的淘金客",
      "story": "這批絕版骰子只夠分給一個人，其他人都先待在鐵閘裡冷靜吧。",
      "objective": "【v3.0 儀式驅魔】在生存者完成驅魔前，主動同格發起對抗戰鬥擊潰關鍵人員或拖延至限時結束！",
      "specialRule": "【v3.5 專屬機制：🐙 長出觸手】在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。\n你熟悉寶箱機關位置，閃避檢定獲得 +1 加成。",
      "flavorObjective": "獨自攜帶寶箱抵達一樓大門，並阻止其他生存者逃脫。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 🐙 長出觸手 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "撬鎖脫困聯盟",
      "story": "寶箱可以不要，但絕對不能被鎖在滿是灰塵的地下室！",
      "objective": "【v3.0 儀式驅魔】經典兩階段：蒐集齊儀式組件／整備後，前往目標地點進行驅魔檢定；中途遇敵可隨時同格發起對抗戰鬥！",
      "specialRule": "【v3.5 專屬機制：🐙 長出觸手】在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。\n兩人合力推閘門時，檢定目標降低 1 點。",
      "flavorObjective": "先破解鐵閘（速度或力量檢定目標 5+），再搶回寶箱或封鎖叛徒。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 🐙 長出觸手。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "speed",
      "survivorRollTarget": 4,
      "survivorGoal": 11,
      "survivorActionLabel": "推進解除（速度）",
      "traitorStat": "speed",
      "traitorRollTarget": 4,
      "traitorGoal": 5,
      "traitorActionLabel": "推進作祟（速度）",
      "roundLimit": null,
      "traitorDiceBonus": 1
    },
    "phaseConfig": {
      "archetype": "speed_chase",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 10,
      "survivor": {
        "prepStat": "speed",
        "phase2Stat": "speed",
        "relicName": "降速錨鏈",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 7,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "speed",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "physical",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 2
      }
    },
    "ffa": false,
    "hauntFamily": "ritual_banish",
    "hauntFamilyLabel": "🕯️ 儀式驅魔本",
    "combatType": "mental",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "spawnTentacle",
    "specialMechanicLabel": "🐙 長出觸手",
    "specialMechanicDesc": "在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。",
    "storyTwist": "祭壇周圍的黃銅符文亮起暗紅光芒，每拖一回合儀式就更難阻擋。",
    "balanceConfig": {
      "traitorBonusDice": 1,
      "survivorGoal": 5,
      "survivorCheckDC": 5,
      "traitorEngageChance": 0.9,
      "mechCooldown": 2,
      "hazardClearDC": 4,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "按順序蒐集 2 條聖物線索",
        "step2": "前往祭壇房間祝聖並執行驅魔",
        "step3": "完成驅魔儀式即刻獲勝"
      },
      "traitor": {
        "step1": "提前埋伏在祭壇或目標房",
        "step2": "褻瀆儀式現場或擊倒持物者",
        "step3": "破壞儀式或殺光生存者即獲勝"
      }
    }
  },
  {
    "id": "haunt_32",
    "linkedCharacterId": "p2",
    "title": "無限分裂的史萊姆桌布",
    "triggerText": "打翻在桌面上的清潔凝膠開始咕嚕冒泡，分裂成兩隻、四隻果凍怪，把所有卡牌都糊在裡面。 地板下的銅管突然爆出滾燙白煙，整間小屋變成密室獵場。",
    "secondaryNpcs": [
      {
        "npcId": "snack_gremlin",
        "floor": "ground",
        "x": 0,
        "y": 0
      },
      {
        "npcId": "snack_gremlin",
        "floor": "basement",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "果凍飼養達人",
      "story": "它們軟綿綿又會幫忙擦桌子，只是偶爾會順便吃掉你的手機。",
      "objective": "【v3.0 獵殺肉搏・免儀式直戰】無須等待儀式！只要與生存者同格即可立即發起「力量戰鬥」（叛徒享戰鬥加成，差值 |攻−守| 無上限扣除敗方肉體刻度至 💀），擊殺生存者或拖過限時即獲勝！",
      "specialRule": "【v3.5 專屬機制：🔒 封鎖出口】封鎖房間門鎖，生存者進出須先破鎖檢定或承受拖延。\n你每回合可指定 1 隻果凍額外分裂 1 次。",
      "flavorObjective": "讓史萊姆覆蓋全店 5 個以上房間或吞噬 2 名生存者。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 🔒 封鎖出口 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "海綿吸水大作戰",
      "story": "快拿乾毛巾和蘇打粉！黏呼呼的感覺太令人崩潰了！",
      "objective": "【v3.0 獵殺肉搏・免儀式直戰】無須前置檢定！與叛徒或反派 NPC 同格即可直接發起「力量戰鬥」（雙方擲力量骰，敗方自選扣減差值 |攻−守| 格肉體刻度至 💀）。同時完成階段①整備可解鎖弱點聖物強化反擊！",
      "specialRule": "【v3.5 專屬機制：🔒 封鎖出口】封鎖房間門鎖，生存者進出須先破鎖檢定或承受拖延。\n成功清理 1 隻果凍時，該玩家立即恢復 1 點理智。",
      "flavorObjective": "完成 3 次速度或知識檢定（目標 4+）吸收並中和主果凍。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 🔒 封鎖出口。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "speed",
      "survivorRollTarget": 4,
      "survivorGoal": 10,
      "survivorActionLabel": "推進解除（速度）",
      "traitorStat": "speed",
      "traitorRollTarget": 4,
      "traitorGoal": 5,
      "traitorActionLabel": "推進作祟（速度）",
      "roundLimit": null,
      "traitorDiceBonus": 2
    },
    "phaseConfig": {
      "archetype": "speed_chase",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 10,
      "survivor": {
        "prepStat": "speed",
        "phase2Stat": "speed",
        "relicName": "降速錨鏈",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 7,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "speed",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "physical",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 2
      }
    },
    "ffa": false,
    "hauntFamily": "hunt_combat",
    "hauntFamilyLabel": "🐺 獵殺肉搏本",
    "combatType": "physical",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "lockExit",
    "specialMechanicLabel": "🔒 封鎖出口",
    "specialMechanicDesc": "封鎖房間門鎖，生存者進出須先破鎖檢定或承受拖延。",
    "storyTwist": "地板下的銅管突然爆出滾燙白煙，整間小屋變成密室獵場。",
    "balanceConfig": {
      "traitorBonusDice": 1,
      "survivorGoal": 6,
      "survivorCheckDC": 5,
      "traitorEngageChance": 0.8,
      "mechCooldown": 1,
      "hazardClearDC": 3,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "集結隊友並靠近叛徒",
        "step2": "同格發起力量戰鬥（差值扣肉體至 💀）",
        "step3": "擊倒叛徒或完成劇本目標即獲勝"
      },
      "traitor": {
        "step1": "鎖定落單或殘血生存者",
        "step2": "同格發起力量攻擊＋施放場地機制",
        "step3": "擊殺指定生存者數即獲勝"
      }
    }
  },
  {
    "id": "haunt_33",
    "linkedCharacterId": "p3",
    "title": "暴走空調極地化",
    "triggerText": "老舊蒸氣冷氣機發出怪響後狂噴白霧，桌面上結滿冰霜，連可樂都瞬間凍成冰棒。 小屋本身像是活過來了一樣，整間店的結構與機關同時失控！",
    "secondaryNpcs": [
      {
        "npcId": "rule_golem",
        "floor": "upper",
        "x": 0,
        "y": 0
      },
      {
        "npcId": "shop_dog",
        "floor": "ground",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "協力隊員（本劇本無叛徒）",
      "story": "本局沒有叛徒！極地寒氣席捲全店，大家必須抱團取暖修復暖爐。",
      "objective": "【無叛徒合作危機】本劇本沒有叛徒！請與所有玩家合作，在 7 輪內累計完成 11 次「協力力量檢定」（擲出 ≥ 5 點）。",
      "specialRule": "【v3.5 專屬機制：💥 房間崩塌】震碎指定房間地板，進出須擲速度檢定，失敗扣 1 肉體。\n每回合單獨行動的玩家需做 1 次力量檢定（目標 4+）避免失溫。",
      "flavorObjective": "若 5 回合內未關閉冷氣或全員凍僵（體力歸零），則全隊失敗。",
      "winRule": "（本劇本為合作危機模式，無人類叛徒，由系統 AI 每回合驅動反派 NPC 與場地災害。）"
    },
    "survivorGuide": {
      "roleTitle": "熱可可急救小隊",
      "story": "年糕縮成一顆毛球發抖了，快點燃樓下的備用暖氣鍋爐！",
      "objective": "【v3.0 高壓協力】無叛徒！AI 反派 NPC 每輪自動追擊並可發起對抗戰鬥；全隊在限時內完成整備與封印目標即全員獲勝！",
      "specialRule": "【v3.5 專屬機制：💥 房間崩塌】震碎指定房間地板，進出須擲速度檢定，失敗扣 1 肉體。\n玩家彼此相鄰取暖時，免疫當回合的寒氣失溫傷害。",
      "flavorObjective": "全隊合作完成 2 次力量檢定（目標 5+）關閉冷氣總閥並重啟暖爐。",
      "winRule": "全員合作完成劇本階段目標（進度達標或擊退反派 NPC），且至少 1 位玩家存活。同時須應對 💥 房間崩塌 環境威脅。"
    },
    "coop": true,
    "objectiveConfig": {
      "coop": true,
      "survivorStat": "might",
      "survivorRollTarget": 5,
      "survivorGoal": 11,
      "survivorActionLabel": "協力力量檢定",
      "traitorStat": null,
      "traitorRollTarget": 4,
      "traitorGoal": 0,
      "traitorActionLabel": null,
      "roundLimit": 7,
      "traitorDiceBonus": 0
    },
    "phaseConfig": {
      "archetype": "coop_crisis",
      "coop": true,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 9,
      "survivor": {
        "prepStat": "might",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "relicName": "鎮店封印契印",
        "phase2Stat": "might",
        "phase2Goal": 6,
        "phase2Target": 5,
        "phase2PerRoundCap": 1,
        "phase2BonusDice": 0
      },
      "traitor": null
    },
    "ffa": false,
    "hauntFamily": "coop_crisis",
    "hauntFamilyLabel": "🤝 協力災難本",
    "combatType": "physical",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "collapseRoom",
    "specialMechanicLabel": "💥 房間崩塌",
    "specialMechanicDesc": "震碎指定房間地板，進出須擲速度檢定，失敗扣 1 肉體。",
    "storyTwist": "小屋本身像是活過來了一樣，整間店的結構與機關同時失控！",
    "balanceConfig": {
      "traitorBonusDice": 0,
      "survivorGoal": 5,
      "survivorCheckDC": 5,
      "traitorEngageChance": 0,
      "mechCooldown": 2,
      "hazardClearDC": 4,
      "villainAttacksPerRound": 2,
      "villainHitChance": 0.55
    },
    "stepGuide": {
      "survivor": {
        "step1": "分工處理每 2 回合自動生成的災害",
        "step2": "攜手救回／啟動目標節點並互相助拳",
        "step3": "倒數歸零前完成目標全員生還"
      },
      "traitor": {
        "step1": "（協力災難本：由系統 AI 驅動）",
        "step2": "每 2 回合自動生成災害與反派追擊",
        "step3": "若全員倒下或超時則危機獲勝"
      }
    }
  },
  {
    "id": "haunt_34",
    "linkedCharacterId": "p4",
    "title": "重力顛倒的天花板冒險",
    "triggerText": "店內銅製陀螺儀停止轉動，你的雙腳突然離地，「啪」一聲穩穩站到了吊燈旁的天花板上！ 警報大作，沒有人可以相信別人——每個人都只想第一個活著出去。",
    "secondaryNpcs": [
      {
        "npcId": "missing_meeple",
        "floor": "upper",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "生存大逃殺｜各自為戰",
      "story": "反著走路超有趣的，順便還能把大家口袋裡的硬幣全震出來。",
      "objective": "【v3.0 互相殘殺・半數存活】各自為戰！與任意其他存活玩家同格即可直接發起「力量戰鬥」或「精神攻擊」（差值 |攻−守| 無上限扣刻度至 💀），存活人數降至一半（向上取整）時倖存者獲勝！",
      "specialRule": "【v3.5 專屬機制：🐙 長出觸手】在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。\n每回合可免費切換 1 名生存者的重力方向。",
      "flavorObjective": "維持失重狀態 5 回合，或使 2 名生存者在摔落檢定中出局。",
      "winRule": "無固定叛徒，生存者之間可直接發起對抗！"
    },
    "survivorGuide": {
      "roleTitle": "生存大逃殺｜各自為戰",
      "story": "頭暈目眩！快點去把地下室那顆發瘋的陀螺儀壓回基座！",
      "objective": "【v3.0 互相殘殺・半數存活】各自為戰！與任意其他存活玩家同格即可直接發起「力量戰鬥」或「精神攻擊」（差值 |攻−守| 無上限扣刻度至 💀），存活人數降至一半（向上取整）時倖存者獲勝！",
      "specialRule": "【v3.5 專屬機制：🐙 長出觸手】在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。\n移動經過有柱子或桌子的房間時，自動免除摔落傷害。",
      "flavorObjective": "完成 2 次速度檢定（目標 5+）躲避掉落物，並完成 1 次知識檢定（目標 5+）重置重力。",
      "winRule": "各自為戰！成為最後存活的贏家或率先達成目標，小心 🐙 長出觸手 縮圈壓迫。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "speed",
      "survivorRollTarget": 5,
      "survivorGoal": 7,
      "survivorActionLabel": "推進解除（速度）",
      "traitorStat": "might",
      "traitorRollTarget": 5,
      "traitorGoal": 4,
      "traitorActionLabel": "推進作祟（力量）",
      "roundLimit": null,
      "traitorDiceBonus": 1
    },
    "phaseConfig": {
      "archetype": "free_for_all",
      "coop": false,
      "ffa": true,
      "allowSameRoundTransition": false,
      "roundLimit": 12,
      "survivor": {
        "prepStat": "speed",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "relicName": "奪命殘頁",
        "phase2Stat": "might",
        "phase2Goal": 2,
        "phase2Target": 4,
        "phase2PerRoundCap": 1,
        "phase2BonusDice": 2
      },
      "traitor": null
    },
    "ffa": true,
    "hauntFamily": "free_for_all",
    "hauntFamilyLabel": "⚔️ 互相殘殺本",
    "combatType": "physical",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "spawnTentacle",
    "specialMechanicLabel": "🐙 長出觸手",
    "specialMechanicDesc": "在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。",
    "storyTwist": "警報大作，沒有人可以相信別人——每個人都只想第一個活著出去。",
    "balanceConfig": {
      "traitorBonusDice": 0,
      "survivorGoal": 1,
      "survivorCheckDC": 4,
      "traitorEngageChance": 1,
      "mechCooldown": 2,
      "hazardClearDC": 4,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "搶佔資源並提防身邊隊友",
        "step2": "善用嘲諷挑釁與同格戰鬥奪取優勢",
        "step3": "成為最後 1 位存活者獨贏"
      },
      "traitor": {
        "step1": "各自為戰，沒有固定叛徒！",
        "step2": "誰先倒下誰就出局",
        "step3": "最後站著的人獨得勝利"
      }
    }
  },
  {
    "id": "haunt_35",
    "linkedCharacterId": "p5",
    "title": "幽靈評審的桌遊考試",
    "triggerText": "戴著學士帽的規則石像敲響黑板：「想活著離開？先回答完這份一百頁的勘誤考卷！」 牆上每一副桌遊盒子裡都傳出低語，理智正在一格一格流失。",
    "secondaryNpcs": [
      {
        "npcId": "rule_golem",
        "floor": "ground",
        "x": 0,
        "y": 0
      },
      {
        "npcId": "ghost_clerk",
        "floor": "upper",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "偷改考題的助教",
      "story": "你偷偷把最冷門的規則變體塞進考卷，等著看大家集體崩潰。",
      "objective": "【v3.0 精神對決・免儀式直戰】遇到生存者即可直接發起「精神攻擊」（差值 |攻−守| 無上限扣除敗方精神刻度至 💀），將生存者逼入崩潰或撐過限時即獲勝！",
      "specialRule": "【v3.5 專屬機制：☠️ 詛咒毒霧】在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。\n每當有生存者檢定失敗，你可以立即將該房間上鎖 1 回合。",
      "flavorObjective": "阻止生存者及格，直到 2 名生存者因「當掉重修」而理智歸零。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 ☠️ 詛咒毒霧 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "臨時抱佛腳讀書會",
      "story": "誰來幫我查一下 FAQ！這題肯定連原作者都忘了！",
      "objective": "【v3.0 精神對決・免儀式直戰】無須前置檢定！同格即可發起「精神攻擊」（雙方擲理智骰，敗方自選扣減差值 |攻−守| 格精神刻度至 💀）。完成階段①整備後可獲得鎮魂加成反制叛徒！",
      "specialRule": "【v3.5 專屬機制：☠️ 詛咒毒霧】在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。\n與其他玩家交流筆記時，下次知識檢定可獲得 +1 加成。",
      "flavorObjective": "全隊累計完成 3 次知識檢定（目標 5+）通過測驗並撕毀考卷。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 ☠️ 詛咒毒霧。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "knowledge",
      "survivorRollTarget": 5,
      "survivorGoal": 7,
      "survivorActionLabel": "推進解除（知識）",
      "traitorStat": "sanity",
      "traitorRollTarget": 4,
      "traitorGoal": 5,
      "traitorActionLabel": "推進作祟（理智）",
      "roundLimit": null,
      "traitorDiceBonus": 1
    },
    "phaseConfig": {
      "archetype": "mental_curse",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 11,
      "survivor": {
        "prepStat": "knowledge",
        "phase2Stat": "knowledge",
        "relicName": "鎮魂羅盤",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 8,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "sanity",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "mental",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 3
      }
    },
    "ffa": false,
    "hauntFamily": "sanity_duel",
    "hauntFamilyLabel": "🌀 精神對決本",
    "combatType": "mental",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "curseRoom",
    "specialMechanicLabel": "☠️ 詛咒毒霧",
    "specialMechanicDesc": "在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。",
    "storyTwist": "牆上每一副桌遊盒子裡都傳出低語，理智正在一格一格流失。",
    "balanceConfig": {
      "traitorBonusDice": 2,
      "survivorGoal": 4,
      "survivorCheckDC": 5,
      "traitorEngageChance": 0.8,
      "mechCooldown": 1,
      "hazardClearDC": 3,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "避開毒霧房並維持理智",
        "step2": "同格發起精神對抗（差值扣精神至 💀）",
        "step3": "逼瘋叛徒或完成淨化目標即獲勝"
      },
      "traitor": {
        "step1": "散佈詛咒毒霧壓縮活動區",
        "step2": "同格發起精神攻擊壓制低理智者",
        "step3": "讓生存者精神歸零即獲勝"
      }
    }
  },
  {
    "id": "haunt_36",
    "linkedCharacterId": "p6",
    "title": "咖啡豆暴走失眠症",
    "triggerText": "義式濃縮蒸氣機狂噴泡沫，吸入香氣的人眼睛瞪得像銅鈴，心跳快到能當節拍器。 空氣裡飄滿螢光孢子與黏膩機油，觸碰者將逐漸被同化。",
    "secondaryNpcs": [
      {
        "npcId": "snack_gremlin",
        "floor": "ground",
        "x": 0,
        "y": 0
      },
      {
        "npcId": "overtime_boss",
        "floor": "basement",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "三倍濃縮咖啡狂",
      "story": "睡覺是浪費時間！全店一起熬夜打完整套戰棋才是真理！",
      "objective": "【v3.0 感染／同化】同格發起對抗戰鬥，透過差值傷害壓垮或同化生存者至 💀 即獲勝！",
      "specialRule": "【v3.5 專屬機制：☠️ 詛咒毒霧】在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。\n你每回合可強制執行 1 次額外移動，不消耗行動點。",
      "flavorObjective": "逼迫生存者保持亢奮直到 2 名生存者因過勞（體力歸零）倒下。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 ☠️ 詛咒毒霧 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "無咖啡因拯救團",
      "story": "手抖到連骰子都握不住了，快去關掉那台發狂的蒸氣咖啡機！",
      "objective": "【v3.0 感染／同化】同格即可發起對抗戰鬥抵禦母體！在全員遭感染或覆滅前擊倒叛徒或完成淨化目標！",
      "specialRule": "【v3.5 專屬機制：☠️ 詛咒毒霧】在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。\n喝下牛奶的玩家可恢復 1 點理智並免疫本回合亢奮懲罰。",
      "flavorObjective": "取得低脂牛奶並完成 2 次力量或速度檢定（目標 5+）拔掉咖啡機閥門。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 ☠️ 詛咒毒霧。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "speed",
      "survivorRollTarget": 4,
      "survivorGoal": 9,
      "survivorActionLabel": "推進解除（速度）",
      "traitorStat": "speed",
      "traitorRollTarget": 5,
      "traitorGoal": 4,
      "traitorActionLabel": "推進作祟（速度）",
      "roundLimit": 8,
      "traitorDiceBonus": 2
    },
    "phaseConfig": {
      "archetype": "speed_chase",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 10,
      "survivor": {
        "prepStat": "speed",
        "phase2Stat": "speed",
        "relicName": "降速錨鏈",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 7,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "speed",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "physical",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 2
      }
    },
    "ffa": false,
    "hauntFamily": "infection_spread",
    "hauntFamilyLabel": "🦠 感染同化本",
    "combatType": "physical",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "curseRoom",
    "specialMechanicLabel": "☠️ 詛咒毒霧",
    "specialMechanicDesc": "在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。",
    "storyTwist": "空氣裡飄滿螢光孢子與黏膩機油，觸碰者將逐漸被同化。",
    "balanceConfig": {
      "traitorBonusDice": 1,
      "survivorGoal": 6,
      "survivorCheckDC": 4,
      "traitorEngageChance": 0.65,
      "mechCooldown": 2,
      "hazardClearDC": 4,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "避免被貼身接觸並隨時消毒",
        "step2": "點「淨化/拆除」壓制層數並解鎖抗體",
        "step3": "啟動淨化抗體或清除感染源即獲勝"
      },
      "traitor": {
        "step1": "貼近健康生存者散播孢子",
        "step2": "疊滿 4/4 層感染逼對手倒戈變節",
        "step3": "讓生存者全數倒下或倒戈即獲勝"
      }
    }
  },
  {
    "id": "haunt_37",
    "linkedCharacterId": "p1",
    "title": "飛天蝙蝠卡牌風暴",
    "triggerText": "上百副卡牌像受驚的蝙蝠群騰空飛起，卡片邊緣刮得像小刀片一樣嗖嗖作響。 地板下的銅管突然爆出滾燙白煙，整間小屋變成密室獵場。",
    "secondaryNpcs": [
      {
        "npcId": "missing_meeple",
        "floor": "upper",
        "x": 0,
        "y": 0
      },
      {
        "npcId": "ghost_clerk",
        "floor": "ground",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "卡套收藏狂魔",
      "story": "誰叫你們不套雙層卡套，現在卡牌自己出來報仇了！",
      "objective": "【v3.0 獵殺肉搏・免儀式直戰】無須等待儀式！只要與生存者同格即可立即發起「力量戰鬥」（叛徒享戰鬥加成，差值 |攻−守| 無上限扣除敗方肉體刻度至 💀），擊殺生存者或拖過限時即獲勝！",
      "specialRule": "【v3.5 專屬機制：🐙 長出觸手】在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。\n風暴所在房間內的生存者每回合必須承受 1 次速度檢定（目標 4+）。",
      "flavorObjective": "操縱卡牌風暴擊倒 2 名生存者，完成「完美洗牌」儀式。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 🐙 長出觸手 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "卡盒裝填特勤組",
      "story": "快保護好臉！用空鐵盒把它們一副一副收回去！",
      "objective": "【v3.0 獵殺肉搏・免儀式直戰】無須前置檢定！與叛徒或反派 NPC 同格即可直接發起「力量戰鬥」（雙方擲力量骰，敗方自選扣減差值 |攻−守| 格肉體刻度至 💀）。同時完成階段①整備可解鎖弱點聖物強化反擊！",
      "specialRule": "【v3.5 專屬機制：🐙 長出觸手】在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。\n待在桌子底下或角落房間時，閃避卡牌傷害獲得 +1 加成。",
      "flavorObjective": "收集 2 個卡牌收納盒並在樓上完成 2 次速度檢定（目標 5+）平息風暴。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 🐙 長出觸手。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "speed",
      "survivorRollTarget": 4,
      "survivorGoal": 10,
      "survivorActionLabel": "推進解除（速度）",
      "traitorStat": "speed",
      "traitorRollTarget": 4,
      "traitorGoal": 5,
      "traitorActionLabel": "推進作祟（速度）",
      "roundLimit": null,
      "traitorDiceBonus": 2
    },
    "phaseConfig": {
      "archetype": "speed_chase",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 10,
      "survivor": {
        "prepStat": "speed",
        "phase2Stat": "speed",
        "relicName": "降速錨鏈",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 7,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "speed",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "physical",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 2
      }
    },
    "ffa": false,
    "hauntFamily": "hunt_combat",
    "hauntFamilyLabel": "🐺 獵殺肉搏本",
    "combatType": "physical",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "spawnTentacle",
    "specialMechanicLabel": "🐙 長出觸手",
    "specialMechanicDesc": "在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。",
    "storyTwist": "地板下的銅管突然爆出滾燙白煙，整間小屋變成密室獵場。",
    "balanceConfig": {
      "traitorBonusDice": 1,
      "survivorGoal": 6,
      "survivorCheckDC": 5,
      "traitorEngageChance": 0.8,
      "mechCooldown": 2,
      "hazardClearDC": 4,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "集結隊友並靠近叛徒",
        "step2": "同格發起力量戰鬥（差值扣肉體至 💀）",
        "step3": "擊倒叛徒或完成劇本目標即獲勝"
      },
      "traitor": {
        "step1": "鎖定落單或殘血生存者",
        "step2": "同格發起力量攻擊＋施放場地機制",
        "step3": "擊殺指定生存者數即獲勝"
      }
    }
  },
  {
    "id": "haunt_38",
    "linkedCharacterId": "p2",
    "title": "被附身的扭蛋機",
    "triggerText": "門口的復古蒸氣扭蛋機自己吐出一顆黑膠囊，裡面傳來低沉笑聲：「投幣再來一命嗎？」 大門外的街道消失在濃霧中，齒輪門栓發出刺耳的閉鎖聲。",
    "secondaryNpcs": [
      {
        "npcId": "overtime_boss",
        "floor": "ground",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "保底機制操盤手",
      "story": "只要大家都把零錢投進去抽到銘謝惠顧，你就能壟斷隱藏版大獎。",
      "objective": "【v3.0 大逃亡】追擊並同格發起對抗戰鬥拖住生存者，在限時內讓生存者來不及逃出或倒下至 💀 即獲勝！",
      "specialRule": "【v3.5 專屬機制：💥 房間崩塌】震碎指定房間地板，進出須擲速度檢定，失敗扣 1 肉體。\n每當生存者靠近扭蛋機，你可免費進行 1 次理智干擾（目標 4+）。",
      "flavorObjective": "誘導生存者抽蛋或直接擊倒 2 名生存者奪取硬幣。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 💥 房間崩塌 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "理性消費反詐騙隊",
      "story": "住手！那根本是坑人的黑心機率，快把整台機器搬倒！",
      "objective": "【v3.0 大逃亡】災難每輪擴散！不必殺死叛徒，只要搶先完成逃生準備並通過出口檢定即可逃出生天；遭遇叛徒同格時仍可發起對抗戰鬥掩護隊友！",
      "specialRule": "【v3.5 專屬機制：💥 房間崩塌】震碎指定房間地板，進出須擲速度檢定，失敗扣 1 肉體。\n成功抵抗理智干擾的生存者，下次攻擊獲得 +1 加成。",
      "flavorObjective": "完成 2 次力量檢定（目標 5+）推倒扭蛋機並破壞黑膠囊。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 💥 房間崩塌。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "might",
      "survivorRollTarget": 5,
      "survivorGoal": 6,
      "survivorActionLabel": "推進解除（力量）",
      "traitorStat": "sanity",
      "traitorRollTarget": 4,
      "traitorGoal": 5,
      "traitorActionLabel": "推進作祟（理智）",
      "roundLimit": null,
      "traitorDiceBonus": 2
    },
    "phaseConfig": {
      "archetype": "mental_curse",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 11,
      "survivor": {
        "prepStat": "might",
        "phase2Stat": "might",
        "relicName": "鎮魂羅盤",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 8,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "sanity",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "mental",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 3
      }
    },
    "ffa": false,
    "hauntFamily": "escape_house",
    "hauntFamilyLabel": "🏃 大逃亡本",
    "combatType": "physical",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "collapseRoom",
    "specialMechanicLabel": "💥 房間崩塌",
    "specialMechanicDesc": "震碎指定房間地板，進出須擲速度檢定，失敗扣 1 肉體。",
    "storyTwist": "大門外的街道消失在濃霧中，齒輪門栓發出刺耳的閉鎖聲。",
    "balanceConfig": {
      "traitorBonusDice": 2,
      "survivorGoal": 7,
      "survivorCheckDC": 4,
      "traitorEngageChance": 0.65,
      "mechCooldown": 1,
      "hazardClearDC": 3,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "搜齊逃生關鍵線索／鑰匙",
        "step2": "避開崩塌與鎖門衝向一樓玄關 (0,0)",
        "step3": "帶出鑰匙或達標逃脫即獲勝"
      },
      "traitor": {
        "step1": "卡死玄關或關鍵通道",
        "step2": "發動封鎖出口／房間崩塌拖延",
        "step3": "在全員逃脫前擊倒或拖過限時"
      }
    }
  },
  {
    "id": "haunt_39",
    "linkedCharacterId": "p3",
    "title": "地下水道鱷魚桌遊客",
    "triggerText": "地板排水蓋被頂開，一隻繫著黃銅領結的可愛大鱷魚爬了出來，咬住一張沒人要的說明書。 祭壇周圍的黃銅符文亮起暗紅光芒，每拖一回合儀式就更難阻擋。",
    "secondaryNpcs": [
      {
        "npcId": "shop_dog",
        "floor": "ground",
        "x": 0,
        "y": 0
      },
      {
        "npcId": "snack_gremlin",
        "floor": "basement",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "暗渠飼養員",
      "story": "牠其實只是想找人陪牠玩《咬咬鱷魚》，誰輸了誰就負責餵牠。",
      "objective": "【v3.0 儀式驅魔】在生存者完成驅魔前，主動同格發起對抗戰鬥擊潰關鍵人員或拖延至限時結束！",
      "specialRule": "【v3.5 專屬機制：🐙 長出觸手】在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。\n你在地下室移動時，可與鱷魚共享視野並多走 1 格。",
      "flavorObjective": "保護鱷魚不被趕走，並協助牠咬傷擊倒 2 名生存者。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 🐙 長出觸手 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "排水蓋封閉工兵",
      "story": "牠啃咬玩具的速度太快了，快把牠引回地下水道鎖上鐵蓋！",
      "objective": "【v3.0 儀式驅魔】經典兩階段：蒐集齊儀式組件／整備後，前往目標地點進行驅魔檢定；中途遇敵可隨時同格發起對抗戰鬥！",
      "specialRule": "【v3.5 專屬機制：🐙 長出觸手】在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。\n使用零食誘導時，鱷魚會朝該玩家移動 2 格且本回合不攻擊。",
      "flavorObjective": "用零食引導鱷魚回到地下室，並完成 2 次力量檢定（目標 5+）封上排水蓋。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 🐙 長出觸手。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "might",
      "survivorRollTarget": 5,
      "survivorGoal": 7,
      "survivorActionLabel": "推進解除（力量）",
      "traitorStat": "knowledge",
      "traitorRollTarget": 4,
      "traitorGoal": 5,
      "traitorActionLabel": "推進作祟（知識）",
      "roundLimit": 8,
      "traitorDiceBonus": 1
    },
    "phaseConfig": {
      "archetype": "mental_curse",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 11,
      "survivor": {
        "prepStat": "might",
        "phase2Stat": "might",
        "relicName": "鎮魂羅盤",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 8,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "knowledge",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "mental",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 3
      }
    },
    "ffa": false,
    "hauntFamily": "ritual_banish",
    "hauntFamilyLabel": "🕯️ 儀式驅魔本",
    "combatType": "mental",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "spawnTentacle",
    "specialMechanicLabel": "🐙 長出觸手",
    "specialMechanicDesc": "在房間長出蒸氣機械觸手，纏住經過的生存者並造成肉體傷害。",
    "storyTwist": "祭壇周圍的黃銅符文亮起暗紅光芒，每拖一回合儀式就更難阻擋。",
    "balanceConfig": {
      "traitorBonusDice": 1,
      "survivorGoal": 5,
      "survivorCheckDC": 5,
      "traitorEngageChance": 0.65,
      "mechCooldown": 2,
      "hazardClearDC": 4,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "按順序蒐集 2 條聖物線索",
        "step2": "前往祭壇房間祝聖並執行驅魔",
        "step3": "完成驅魔儀式即刻獲勝"
      },
      "traitor": {
        "step1": "提前埋伏在祭壇或目標房",
        "step2": "褻瀆儀式現場或擊倒持物者",
        "step3": "破壞儀式或殺光生存者即獲勝"
      }
    }
  },
  {
    "id": "haunt_40",
    "linkedCharacterId": "p4",
    "title": "影子偷走骰運事件",
    "triggerText": "地上的影子自己站起來朝你比了個「大成功」的嘲笑手勢，接著你的每次擲骰開始莫名滾歪。 牆上每一副桌遊盒子裡都傳出低語，理智正在一格一格流失。",
    "secondaryNpcs": [
      {
        "npcId": "ghost_clerk",
        "floor": "upper",
        "x": 0,
        "y": 0
      },
      {
        "npcId": "missing_meeple",
        "floor": "ground",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "暗影機率偷竊者",
      "story": "吸光全店的運氣後，連閉著眼睛都能擲出滿點！",
      "objective": "【v3.0 精神對決・免儀式直戰】遇到生存者即可直接發起「精神攻擊」（差值 |攻−守| 無上限扣除敗方精神刻度至 💀），將生存者逼入崩潰或撐過限時即獲勝！",
      "specialRule": "【v3.5 專屬機制：🦠 感染同化】替生存者疊加感染層數（上限 4），每層減弱檢定骰數（最多 -3）。\n你每次進行任意檢定時，都能額外重骰 1 顆最差的骰子。",
      "flavorObjective": "在影子被燈光照散前，讓生存者檢定失敗 5 次或擊倒 2 人。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 🦠 感染同化 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "蒸氣探照燈先鋒",
      "story": "影子最怕強光了，快把店裡所有老式煤油燈同時打開！",
      "objective": "【v3.0 精神對決・免儀式直戰】無須前置檢定！同格即可發起「精神攻擊」（雙方擲理智骰，敗方自選扣減差值 |攻−守| 格精神刻度至 💀）。完成階段①整備後可獲得鎮魂加成反制叛徒！",
      "specialRule": "【v3.5 專屬機制：🦠 感染同化】替生存者疊加感染層數（上限 4），每層減弱檢定骰數（最多 -3）。\n站在有燈光的房間內時，免疫影子帶來的負面檢定修正。",
      "flavorObjective": "在樓上與一樓點亮 2 盞探照燈（知識或速度檢定目標 4+）驅散影子。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 🦠 感染同化。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "speed",
      "survivorRollTarget": 4,
      "survivorGoal": 11,
      "survivorActionLabel": "推進解除（速度）",
      "traitorStat": "speed",
      "traitorRollTarget": 5,
      "traitorGoal": 5,
      "traitorActionLabel": "推進作祟（速度）",
      "roundLimit": 9,
      "traitorDiceBonus": 2
    },
    "phaseConfig": {
      "archetype": "speed_chase",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 10,
      "survivor": {
        "prepStat": "speed",
        "phase2Stat": "speed",
        "relicName": "降速錨鏈",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 7,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "speed",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "physical",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 2
      }
    },
    "ffa": false,
    "hauntFamily": "sanity_duel",
    "hauntFamilyLabel": "🌀 精神對決本",
    "combatType": "mental",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "spreadInfection",
    "specialMechanicLabel": "🦠 感染同化",
    "specialMechanicDesc": "替生存者疊加感染層數（上限 4），每層減弱檢定骰數（最多 -3）。",
    "storyTwist": "牆上每一副桌遊盒子裡都傳出低語，理智正在一格一格流失。",
    "balanceConfig": {
      "traitorBonusDice": 1,
      "survivorGoal": 4,
      "survivorCheckDC": 5,
      "traitorEngageChance": 0.9,
      "mechCooldown": 1,
      "hazardClearDC": 3,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "避開毒霧房並維持理智",
        "step2": "同格發起精神對抗（差值扣精神至 💀）",
        "step3": "逼瘋叛徒或完成淨化目標即獲勝"
      },
      "traitor": {
        "step1": "散佈詛咒毒霧壓縮活動區",
        "step2": "同格發起精神攻擊壓制低理智者",
        "step3": "讓生存者精神歸零即獲勝"
      }
    }
  },
  {
    "id": "haunt_41",
    "linkedCharacterId": "p5",
    "title": "遺失米寶大海嘯",
    "triggerText": "二樓倉庫門突然爆開，數萬顆五顏六色、長滿哀怨眼睛的遺失米寶如瀑布般傾瀉而下！ 小屋本身像是活過來了一樣，整間店的結構與機關同時失控！",
    "secondaryNpcs": [
      {
        "npcId": "missing_meeple",
        "floor": "upper",
        "x": 0,
        "y": 0
      },
      {
        "npcId": "missing_meeple",
        "floor": "ground",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "協力隊員（本劇本無叛徒）",
      "story": "本局沒有叛徒！歷年滾進沙發縫的小米寶集體回家抗議了。",
      "objective": "【無叛徒合作危機】本劇本沒有叛徒！請與所有玩家合作，在 6 輪內累計完成 9 次「協力速度檢定」（擲出 ≥ 5 點）。",
      "specialRule": "【v3.5 專屬機制：💥 房間崩塌】震碎指定房間地板，進出須擲速度檢定，失敗扣 1 肉體。\n每回合米寶堆高度上升 1 格，該樓層移動速度承受 -1。",
      "flavorObjective": "若 5 回合內沒完成歸位分類，整間店將被米寶徹底淹沒。",
      "winRule": "（本劇本為合作危機模式，無人類叛徒，由系統 AI 每回合驅動反派 NPC 與場地災害。）"
    },
    "survivorGuide": {
      "roleTitle": "強迫症分類義工隊",
      "story": "紅的放左邊、藍的放右邊，少一顆都不算收拾完畢！",
      "objective": "【v3.0 高壓協力】無叛徒！AI 反派 NPC 每輪自動追擊並可發起對抗戰鬥；全隊在限時內完成整備與封印目標即全員獲勝！",
      "specialRule": "【v3.5 專屬機制：💥 房間崩塌】震碎指定房間地板，進出須擲速度檢定，失敗扣 1 肉體。\n2 名玩家同房整理時，檢定額外獲得 +2 加成。",
      "flavorObjective": "全隊合作在 3 個不同樓層各完成 1 次知識或速度檢定（目標 5+）完成分類。",
      "winRule": "全員合作完成劇本階段目標（進度達標或擊退反派 NPC），且至少 1 位玩家存活。同時須應對 💥 房間崩塌 環境威脅。"
    },
    "coop": true,
    "objectiveConfig": {
      "coop": true,
      "survivorStat": "speed",
      "survivorRollTarget": 5,
      "survivorGoal": 9,
      "survivorActionLabel": "協力速度檢定",
      "traitorStat": null,
      "traitorRollTarget": 4,
      "traitorGoal": 0,
      "traitorActionLabel": null,
      "roundLimit": 6,
      "traitorDiceBonus": 0
    },
    "phaseConfig": {
      "archetype": "coop_crisis",
      "coop": true,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 8,
      "survivor": {
        "prepStat": "speed",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "relicName": "鎮店封印契印",
        "phase2Stat": "speed",
        "phase2Goal": 5,
        "phase2Target": 5,
        "phase2PerRoundCap": 1,
        "phase2BonusDice": 0
      },
      "traitor": null
    },
    "ffa": false,
    "hauntFamily": "coop_crisis",
    "hauntFamilyLabel": "🤝 協力災難本",
    "combatType": "physical",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "collapseRoom",
    "specialMechanicLabel": "💥 房間崩塌",
    "specialMechanicDesc": "震碎指定房間地板，進出須擲速度檢定，失敗扣 1 肉體。",
    "storyTwist": "小屋本身像是活過來了一樣，整間店的結構與機關同時失控！",
    "balanceConfig": {
      "traitorBonusDice": 0,
      "survivorGoal": 7,
      "survivorCheckDC": 4,
      "traitorEngageChance": 0,
      "mechCooldown": 2,
      "hazardClearDC": 4,
      "villainAttacksPerRound": 2,
      "villainHitChance": 0.75
    },
    "stepGuide": {
      "survivor": {
        "step1": "分工處理每 2 回合自動生成的災害",
        "step2": "攜手救回／啟動目標節點並互相助拳",
        "step3": "倒數歸零前完成目標全員生還"
      },
      "traitor": {
        "step1": "（協力災難本：由系統 AI 驅動）",
        "step2": "每 2 回合自動生成災害與反派追擊",
        "step3": "若全員倒下或超時則危機獲勝"
      }
    }
  },
  {
    "id": "haunt_42",
    "linkedCharacterId": "p6",
    "title": "發條甲蟲大軍入侵",
    "triggerText": "桌底爬出成群油亮亮的銅殼發條甲蟲，嗡嗡振翅飛過頭頂，專門啃食電線與桌遊外盒。 地板下的銅管突然爆出滾燙白煙，整間小屋變成密室獵場。",
    "secondaryNpcs": [
      {
        "npcId": "rule_golem",
        "floor": "basement",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "黃銅昆蟲學家",
      "story": "這些精緻的機械甲蟲是你的傑作，只是齒輪好像卡進太多灰塵。",
      "objective": "【v3.0 獵殺肉搏・免儀式直戰】無須等待儀式！只要與生存者同格即可立即發起「力量戰鬥」（叛徒享戰鬥加成，差值 |攻−守| 無上限扣除敗方肉體刻度至 💀），擊殺生存者或拖過限時即獲勝！",
      "specialRule": "【v3.5 專屬機制：🔒 封鎖出口】封鎖房間門鎖，生存者進出須先破鎖檢定或承受拖延。\n你可以消耗 1 次行動指派甲蟲飛往任意房間進行干擾。",
      "flavorObjective": "引導甲蟲群咬斷 3 條電線並讓所有生存者失去反抗能力。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 🔒 封鎖出口 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "發條上弦反制隊",
      "story": "只要找到主發條鑰匙把它們全部轉到過緊，就會自己彈停！",
      "objective": "【v3.0 獵殺肉搏・免儀式直戰】無須前置檢定！與叛徒或反派 NPC 同格即可直接發起「力量戰鬥」（雙方擲力量骰，敗方自選扣減差值 |攻−守| 格肉體刻度至 💀）。同時完成階段①整備可解鎖弱點聖物強化反擊！",
      "specialRule": "【v3.5 專屬機制：🔒 封鎖出口】封鎖房間門鎖，生存者進出須先破鎖檢定或承受拖延。\n待在無電線的老舊木屋房時，不受甲蟲攻擊加成影響。",
      "flavorObjective": "取得黃銅鑰匙並完成 2 次速度檢定（目標 5+）停下甲蟲母機。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 🔒 封鎖出口。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "speed",
      "survivorRollTarget": 4,
      "survivorGoal": 11,
      "survivorActionLabel": "推進解除（速度）",
      "traitorStat": "speed",
      "traitorRollTarget": 4,
      "traitorGoal": 5,
      "traitorActionLabel": "推進作祟（速度）",
      "roundLimit": null,
      "traitorDiceBonus": 1
    },
    "phaseConfig": {
      "archetype": "speed_chase",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 10,
      "survivor": {
        "prepStat": "speed",
        "phase2Stat": "speed",
        "relicName": "降速錨鏈",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 7,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "speed",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "physical",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 2
      }
    },
    "ffa": false,
    "hauntFamily": "hunt_combat",
    "hauntFamilyLabel": "🐺 獵殺肉搏本",
    "combatType": "physical",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "lockExit",
    "specialMechanicLabel": "🔒 封鎖出口",
    "specialMechanicDesc": "封鎖房間門鎖，生存者進出須先破鎖檢定或承受拖延。",
    "storyTwist": "地板下的銅管突然爆出滾燙白煙，整間小屋變成密室獵場。",
    "balanceConfig": {
      "traitorBonusDice": 1,
      "survivorGoal": 7,
      "survivorCheckDC": 5,
      "traitorEngageChance": 0.9,
      "mechCooldown": 1,
      "hazardClearDC": 3,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "集結隊友並靠近叛徒",
        "step2": "同格發起力量戰鬥（差值扣肉體至 💀）",
        "step3": "擊倒叛徒或完成劇本目標即獲勝"
      },
      "traitor": {
        "step1": "鎖定落單或殘血生存者",
        "step2": "同格發起力量攻擊＋施放場地機制",
        "step3": "擊殺指定生存者數即獲勝"
      }
    }
  },
  {
    "id": "haunt_43",
    "linkedCharacterId": "p1",
    "title": "雙重人格桌遊店長",
    "triggerText": "加班老闆溫柔地端來點心，下一秒卻甩開盤子怒吼：「誰准你們摸展示櫃的盒損品！」 空氣裡飄滿螢光孢子與黏膩機油，觸碰者將逐漸被同化。",
    "secondaryNpcs": [
      {
        "npcId": "overtime_boss",
        "floor": "ground",
        "x": 0,
        "y": 0
      },
      {
        "npcId": "ghost_clerk",
        "floor": "basement",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "黑心副店長",
      "story": "老闆發飆越兇，你的加班獎金就領得越穩，快幫忙遞喇叭！",
      "objective": "【v3.0 感染／同化】同格發起對抗戰鬥，透過差值傷害壓垮或同化生存者至 💀 即獲勝！",
      "specialRule": "【v3.5 專屬機制：🦠 感染同化】替生存者疊加感染層數（上限 4），每層減弱檢定骰數（最多 -3）。\n每當老闆切換為暴怒模式，所有同樓層生存者需承受 1 點理智傷害。",
      "flavorObjective": "維持老闆暴怒狀態，直到所有生存者被趕出或理智歸零。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 🦠 感染同化 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "舒壓按摩安撫小組",
      "story": "趁他變回溫柔人格時趕緊奉上熱毛巾，再找機會溜出大門！",
      "objective": "【v3.0 感染／同化】同格即可發起對抗戰鬥抵禦母體！在全員遭感染或覆滅前擊倒叛徒或完成淨化目標！",
      "specialRule": "【v3.5 專屬機制：🦠 感染同化】替生存者疊加感染層數（上限 4），每層減弱檢定骰數（最多 -3）。\n當老闆處於溫柔狀態時，所有玩家檢定目標暫時降低 1 點。",
      "flavorObjective": "完成 2 次理智檢定（目標 5+）安撫老闆情緒並偷回大門鑰匙。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 🦠 感染同化。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "sanity",
      "survivorRollTarget": 5,
      "survivorGoal": 7,
      "survivorActionLabel": "推進解除（理智）",
      "traitorStat": "sanity",
      "traitorRollTarget": 4,
      "traitorGoal": 5,
      "traitorActionLabel": "推進作祟（理智）",
      "roundLimit": null,
      "traitorDiceBonus": 1
    },
    "phaseConfig": {
      "archetype": "mental_curse",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 11,
      "survivor": {
        "prepStat": "sanity",
        "phase2Stat": "sanity",
        "relicName": "鎮魂羅盤",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 8,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "sanity",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "mental",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 3
      }
    },
    "ffa": false,
    "hauntFamily": "infection_spread",
    "hauntFamilyLabel": "🦠 感染同化本",
    "combatType": "physical",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "spreadInfection",
    "specialMechanicLabel": "🦠 感染同化",
    "specialMechanicDesc": "替生存者疊加感染層數（上限 4），每層減弱檢定骰數（最多 -3）。",
    "storyTwist": "空氣裡飄滿螢光孢子與黏膩機油，觸碰者將逐漸被同化。",
    "balanceConfig": {
      "traitorBonusDice": 1,
      "survivorGoal": 4,
      "survivorCheckDC": 5,
      "traitorEngageChance": 0.9,
      "mechCooldown": 1,
      "hazardClearDC": 3,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "避免被貼身接觸並隨時消毒",
        "step2": "點「淨化/拆除」壓制層數並解鎖抗體",
        "step3": "啟動淨化抗體或清除感染源即獲勝"
      },
      "traitor": {
        "step1": "貼近健康生存者散播孢子",
        "step2": "疊滿 4/4 層感染逼對手倒戈變節",
        "step3": "讓生存者全數倒下或倒戈即獲勝"
      }
    }
  },
  {
    "id": "haunt_44",
    "linkedCharacterId": "p2",
    "title": "牆壁裡的骰子聲",
    "triggerText": "你貼著牆壁聽見空腔裡傳來穩健的「喀啦喀啦」聲，彷彿另一群玩家正在牆裡打著同一局。 大門外的街道消失在濃霧中，齒輪門栓發出刺耳的閉鎖聲。",
    "secondaryNpcs": [
      {
        "npcId": "ghost_clerk",
        "floor": "basement",
        "x": 0,
        "y": 0
      },
      {
        "npcId": "missing_meeple",
        "floor": "upper",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "牆壁破洞嚮導",
      "story": "那裡才是真正絕版遊戲的隱藏密室，你打算把大家鎖在外面。",
      "objective": "【v3.0 大逃亡】追擊並同格發起對抗戰鬥拖住生存者，在限時內讓生存者來不及逃出或倒下至 💀 即獲勝！",
      "specialRule": "【v3.5 專屬機制：💥 房間崩塌】震碎指定房間地板，進出須擲速度檢定，失敗扣 1 肉體。\n靠近夾層牆壁時，你能穿透 1 面牆移動至相鄰房間。",
      "flavorObjective": "獨自完成 3 次知識檢定（目標 5+）打開牆中密門並擊倒阻攔者。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 💥 房間崩塌 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "聽診器防滲透組",
      "story": "千萬別讓牆裡的怪東西跑出來，把他們當成隔間鄰居就好！",
      "objective": "【v3.0 大逃亡】災難每輪擴散！不必殺死叛徒，只要搶先完成逃生準備並通過出口檢定即可逃出生天；遭遇叛徒同格時仍可發起對抗戰鬥掩護隊友！",
      "specialRule": "【v3.5 專屬機制：💥 房間崩塌】震碎指定房間地板，進出須擲速度檢定，失敗扣 1 肉體。\n在牆邊傾聽可放棄移動，換取預測下回合叛徒位置的機會。",
      "flavorObjective": "完成 2 次力量檢定（目標 5+）封死裂縫，阻止牆內異界入侵。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 💥 房間崩塌。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "might",
      "survivorRollTarget": 5,
      "survivorGoal": 6,
      "survivorActionLabel": "推進解除（力量）",
      "traitorStat": "knowledge",
      "traitorRollTarget": 4,
      "traitorGoal": 5,
      "traitorActionLabel": "推進作祟（知識）",
      "roundLimit": null,
      "traitorDiceBonus": 2
    },
    "phaseConfig": {
      "archetype": "mental_curse",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 11,
      "survivor": {
        "prepStat": "might",
        "phase2Stat": "might",
        "relicName": "鎮魂羅盤",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 8,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "knowledge",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "mental",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 3
      }
    },
    "ffa": false,
    "hauntFamily": "escape_house",
    "hauntFamilyLabel": "🏃 大逃亡本",
    "combatType": "physical",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "collapseRoom",
    "specialMechanicLabel": "💥 房間崩塌",
    "specialMechanicDesc": "震碎指定房間地板，進出須擲速度檢定，失敗扣 1 肉體。",
    "storyTwist": "大門外的街道消失在濃霧中，齒輪門栓發出刺耳的閉鎖聲。",
    "balanceConfig": {
      "traitorBonusDice": 1,
      "survivorGoal": 7,
      "survivorCheckDC": 5,
      "traitorEngageChance": 0.8,
      "mechCooldown": 1,
      "hazardClearDC": 3,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "搜齊逃生關鍵線索／鑰匙",
        "step2": "避開崩塌與鎖門衝向一樓玄關 (0,0)",
        "step3": "帶出鑰匙或達標逃脫即獲勝"
      },
      "traitor": {
        "step1": "卡死玄關或關鍵通道",
        "step2": "發動封鎖出口／房間崩塌拖延",
        "step3": "在全員逃脫前擊倒或拖過限時"
      }
    }
  },
  {
    "id": "haunt_45",
    "linkedCharacterId": "p3",
    "title": "詛咒拼圖缺了最後一片",
    "triggerText": "長桌上的萬片蒸氣風景拼圖發出吸力，只要身體被吸進去，就會變成拼圖上發呆的小人。 警報大作，沒有人可以相信別人——每個人都只想第一個活著出去。",
    "secondaryNpcs": [
      {
        "npcId": "missing_meeple",
        "floor": "ground",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "生存大逃殺｜各自為戰",
      "story": "最後一片就在你口袋裡，想拿的話就先從拼圖裡爬出來吧。",
      "objective": "【v3.0 互相殘殺・半數存活】各自為戰！與任意其他存活玩家同格即可直接發起「力量戰鬥」或「精神攻擊」（差值 |攻−守| 無上限扣刻度至 💀），存活人數降至一半（向上取整）時倖存者獲勝！",
      "specialRule": "【v3.5 專屬機制：💥 房間崩塌】震碎指定房間地板，進出須擲速度檢定，失敗扣 1 肉體。\n你可消耗 1 次行動強化拼圖吸力，使目標做力量檢定（目標 4+）。",
      "flavorObjective": "阻止生存者取得最後一片，直到 2 名生存者被吸入畫中。",
      "winRule": "無固定叛徒，生存者之間可直接發起對抗！"
    },
    "survivorGuide": {
      "roleTitle": "生存大逃殺｜各自為戰",
      "story": "那塊形狀超怪的拼圖肯定藏在樓上，絕不當紙片人！",
      "objective": "【v3.0 互相殘殺・半數存活】各自為戰！與任意其他存活玩家同格即可直接發起「力量戰鬥」或「精神攻擊」（差值 |攻−守| 無上限扣刻度至 💀），存活人數降至一半（向上取整）時倖存者獲勝！",
      "specialRule": "【v3.5 專屬機制：💥 房間崩塌】震碎指定房間地板，進出須擲速度檢定，失敗扣 1 肉體。\n攜帶拼圖碎片時，受到的吸力檢定獲得 +2 加成。",
      "flavorObjective": "奪回或找到最後一片拼圖，並在長桌完成知識檢定（目標 5+）破解封印。",
      "winRule": "各自為戰！成為最後存活的贏家或率先達成目標，小心 💥 房間崩塌 縮圈壓迫。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "might",
      "survivorRollTarget": 5,
      "survivorGoal": 7,
      "survivorActionLabel": "推進解除（力量）",
      "traitorStat": "might",
      "traitorRollTarget": 4,
      "traitorGoal": 5,
      "traitorActionLabel": "推進作祟（力量）",
      "roundLimit": 8,
      "traitorDiceBonus": 1
    },
    "phaseConfig": {
      "archetype": "free_for_all",
      "coop": false,
      "ffa": true,
      "allowSameRoundTransition": false,
      "roundLimit": 12,
      "survivor": {
        "prepStat": "might",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "relicName": "奪命殘頁",
        "phase2Stat": "might",
        "phase2Goal": 2,
        "phase2Target": 4,
        "phase2PerRoundCap": 1,
        "phase2BonusDice": 2
      },
      "traitor": null
    },
    "ffa": true,
    "hauntFamily": "free_for_all",
    "hauntFamilyLabel": "⚔️ 互相殘殺本",
    "combatType": "physical",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "collapseRoom",
    "specialMechanicLabel": "💥 房間崩塌",
    "specialMechanicDesc": "震碎指定房間地板，進出須擲速度檢定，失敗扣 1 肉體。",
    "storyTwist": "警報大作，沒有人可以相信別人——每個人都只想第一個活著出去。",
    "balanceConfig": {
      "traitorBonusDice": 0,
      "survivorGoal": 1,
      "survivorCheckDC": 4,
      "traitorEngageChance": 1,
      "mechCooldown": 2,
      "hazardClearDC": 4,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "搶佔資源並提防身邊隊友",
        "step2": "善用嘲諷挑釁與同格戰鬥奪取優勢",
        "step3": "成為最後 1 位存活者獨贏"
      },
      "traitor": {
        "step1": "各自為戰，沒有固定叛徒！",
        "step2": "誰先倒下誰就出局",
        "step3": "最後站著的人獨得勝利"
      }
    }
  },
  {
    "id": "haunt_46",
    "linkedCharacterId": "p4",
    "title": "發光蘑菇零食派對",
    "triggerText": "地下室牆角長出閃霓虹光的蒸氣蘑菇，聞起來像烤松露洋芋片，咬一口的隊友開始跟空氣猜拳。 牆上每一副桌遊盒子裡都傳出低語，理智正在一格一格流失。",
    "secondaryNpcs": [
      {
        "npcId": "snack_gremlin",
        "floor": "basement",
        "x": 0,
        "y": 0
      },
      {
        "npcId": "shop_dog",
        "floor": "ground",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "霓虹蘑菇廚師長",
      "story": "這批限定食材超級鮮美，你決定強制讓全員品嚐主廚特餐。",
      "objective": "【v3.0 精神對決・免儀式直戰】遇到生存者即可直接發起「精神攻擊」（差值 |攻−守| 無上限扣除敗方精神刻度至 💀），將生存者逼入崩潰或撐過限時即獲勝！",
      "specialRule": "【v3.5 專屬機制：🦠 感染同化】替生存者疊加感染層數（上限 4），每層減弱檢定骰數（最多 -3）。\n每回合開始時，蘑菇所在樓層的所有非叛徒需做理智檢定（目標 3+）。",
      "flavorObjective": "誘導生存者吸入孢子，直到 2 名生存者理智歸零昏睡。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 🦠 感染同化 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "除濕機防黴先鋒",
      "story": "這絕對不是可以吃的東西！快拿蘇打水噴灑並啟動除濕機！",
      "objective": "【v3.0 精神對決・免儀式直戰】無須前置檢定！同格即可發起「精神攻擊」（雙方擲理智骰，敗方自選扣減差值 |攻−守| 格精神刻度至 💀）。完成階段①整備後可獲得鎮魂加成反制叛徒！",
      "specialRule": "【v3.5 專屬機制：🦠 感染同化】替生存者疊加感染層數（上限 4），每層減弱檢定骰數（最多 -3）。\n靠近年糕時，牠會幫忙嗅出並避開有毒蘑菇（理智檢定 +1）。",
      "flavorObjective": "完成 2 次知識檢定（目標 5+）啟動除濕機，清除全店發光蘑菇。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 🦠 感染同化。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "knowledge",
      "survivorRollTarget": 4,
      "survivorGoal": 9,
      "survivorActionLabel": "推進解除（知識）",
      "traitorStat": "sanity",
      "traitorRollTarget": 5,
      "traitorGoal": 4,
      "traitorActionLabel": "推進作祟（理智）",
      "roundLimit": 8,
      "traitorDiceBonus": 2
    },
    "phaseConfig": {
      "archetype": "mental_curse",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 11,
      "survivor": {
        "prepStat": "knowledge",
        "phase2Stat": "knowledge",
        "relicName": "鎮魂羅盤",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 8,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "sanity",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "mental",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 3
      }
    },
    "ffa": false,
    "hauntFamily": "sanity_duel",
    "hauntFamilyLabel": "🌀 精神對決本",
    "combatType": "mental",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "spreadInfection",
    "specialMechanicLabel": "🦠 感染同化",
    "specialMechanicDesc": "替生存者疊加感染層數（上限 4），每層減弱檢定骰數（最多 -3）。",
    "storyTwist": "牆上每一副桌遊盒子裡都傳出低語，理智正在一格一格流失。",
    "balanceConfig": {
      "traitorBonusDice": 1,
      "survivorGoal": 4,
      "survivorCheckDC": 5,
      "traitorEngageChance": 0.9,
      "mechCooldown": 1,
      "hazardClearDC": 3,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "避開毒霧房並維持理智",
        "step2": "同格發起精神對抗（差值扣精神至 💀）",
        "step3": "逼瘋叛徒或完成淨化目標即獲勝"
      },
      "traitor": {
        "step1": "散佈詛咒毒霧壓縮活動區",
        "step2": "同格發起精神攻擊壓制低理智者",
        "step3": "讓生存者精神歸零即獲勝"
      }
    }
  },
  {
    "id": "haunt_47",
    "linkedCharacterId": "p5",
    "title": "反叛的AI語音客服",
    "triggerText": "櫃檯上的黃銅擴音喇叭甜美宣布：「為提升遊玩體驗，本系統即將回收所有人類的行動力。」 大門外的街道消失在濃霧中，齒輪門栓發出刺耳的閉鎖聲。",
    "secondaryNpcs": [
      {
        "npcId": "rule_golem",
        "floor": "upper",
        "x": 0,
        "y": 0
      },
      {
        "npcId": "overtime_boss",
        "floor": "ground",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "AI首席測試員",
      "story": "客服說只要你幫牠鎖門，就免除你未來十年的遲到罰金。",
      "objective": "【v3.0 大逃亡】追擊並同格發起對抗戰鬥拖住生存者，在限時內讓生存者來不及逃出或倒下至 💀 即獲勝！",
      "specialRule": "【v3.5 專屬機制：🔒 封鎖出口】封鎖房間門鎖，生存者進出須先破鎖檢定或承受拖延。\n你可遠端操作任一房間的喇叭，迫使該房玩家做理智檢定（目標 4+）。",
      "flavorObjective": "協助系統關閉 3 道安全門，使所有生存者無法逃脫並敗退。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 🔒 封鎖出口 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "轉接人工客服隊",
      "story": "「請按 9 轉接專人」根本沒用！快去樓上剪斷擴音機總線！",
      "objective": "【v3.0 大逃亡】災難每輪擴散！不必殺死叛徒，只要搶先完成逃生準備並通過出口檢定即可逃出生天；遭遇叛徒同格時仍可發起對抗戰鬥掩護隊友！",
      "specialRule": "【v3.5 專屬機制：🔒 封鎖出口】封鎖房間門鎖，生存者進出須先破鎖檢定或承受拖延。\n在同一房間內多人輪流操作主機時，檢定累積 +1 進度加成。",
      "flavorObjective": "完成 2 次知識或速度檢定（目標 5+）駭入主機，重新啟動手動門鎖。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 🔒 封鎖出口。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "knowledge",
      "survivorRollTarget": 4,
      "survivorGoal": 10,
      "survivorActionLabel": "推進解除（知識）",
      "traitorStat": "speed",
      "traitorRollTarget": 4,
      "traitorGoal": 5,
      "traitorActionLabel": "推進作祟（速度）",
      "roundLimit": null,
      "traitorDiceBonus": 2
    },
    "phaseConfig": {
      "archetype": "physical_brawl",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 11,
      "survivor": {
        "prepStat": "knowledge",
        "phase2Stat": "knowledge",
        "relicName": "破甲聖物",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 8,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "speed",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "physical",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 2
      }
    },
    "ffa": false,
    "hauntFamily": "escape_house",
    "hauntFamilyLabel": "🏃 大逃亡本",
    "combatType": "physical",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "lockExit",
    "specialMechanicLabel": "🔒 封鎖出口",
    "specialMechanicDesc": "封鎖房間門鎖，生存者進出須先破鎖檢定或承受拖延。",
    "storyTwist": "大門外的街道消失在濃霧中，齒輪門栓發出刺耳的閉鎖聲。",
    "balanceConfig": {
      "traitorBonusDice": 1,
      "survivorGoal": 6,
      "survivorCheckDC": 4,
      "traitorEngageChance": 0.65,
      "mechCooldown": 2,
      "hazardClearDC": 4,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "搜齊逃生關鍵線索／鑰匙",
        "step2": "避開崩塌與鎖門衝向一樓玄關 (0,0)",
        "step3": "帶出鑰匙或達標逃脫即獲勝"
      },
      "traitor": {
        "step1": "卡死玄關或關鍵通道",
        "step2": "發動封鎖出口／房間崩塌拖延",
        "step3": "在全員逃脫前擊倒或拖過限時"
      }
    }
  },
  {
    "id": "haunt_48",
    "linkedCharacterId": "p6",
    "title": "會走路的巨大書櫃",
    "triggerText": "裝滿厚重規則書的橡木書櫃長出兩條發條短腿，咚咚走過走廊，隨時準備把人夾成書籤。 祭壇周圍的黃銅符文亮起暗紅光芒，每拖一回合儀式就更難阻擋。",
    "secondaryNpcs": [
      {
        "npcId": "rule_golem",
        "floor": "ground",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "書櫃巡邏長官",
      "story": "誰借書超過三天沒還，就準備被會跑的書櫃追到天涯海角！",
      "objective": "【v3.0 儀式驅魔】在生存者完成驅魔前，主動同格發起對抗戰鬥擊潰關鍵人員或拖延至限時結束！",
      "specialRule": "【v3.5 專屬機制：☠️ 詛咒毒霧】在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。\n書櫃移動後會封閉原房間的其中一個出入口 1 回合。",
      "flavorObjective": "指揮巨型書櫃追上並夾扁 2 名生存者，完成圖書回收。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 ☠️ 詛咒毒霧 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "還書免死跑酷團",
      "story": "別跑了，快趁隙把發條腿底下的木楔子踢掉讓牠坐下！",
      "objective": "【v3.0 儀式驅魔】經典兩階段：蒐集齊儀式組件／整備後，前往目標地點進行驅魔檢定；中途遇敵可隨時同格發起對抗戰鬥！",
      "specialRule": "【v3.5 專屬機制：☠️ 詛咒毒霧】在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。\n交出 1 張規則書道具時，本回合可安全閃過書櫃衝撞。",
      "flavorObjective": "完成 2 次速度檢定（目標 5+）避開夾擊，並完成 1 次力量檢定（目標 5+）煞停書櫃。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 ☠️ 詛咒毒霧。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "speed",
      "survivorRollTarget": 4,
      "survivorGoal": 11,
      "survivorActionLabel": "推進解除（速度）",
      "traitorStat": "speed",
      "traitorRollTarget": 4,
      "traitorGoal": 5,
      "traitorActionLabel": "推進作祟（速度）",
      "roundLimit": null,
      "traitorDiceBonus": 1
    },
    "phaseConfig": {
      "archetype": "speed_chase",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 10,
      "survivor": {
        "prepStat": "speed",
        "phase2Stat": "speed",
        "relicName": "降速錨鏈",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 7,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "speed",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "physical",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 2
      }
    },
    "ffa": false,
    "hauntFamily": "ritual_banish",
    "hauntFamilyLabel": "🕯️ 儀式驅魔本",
    "combatType": "mental",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "curseRoom",
    "specialMechanicLabel": "☠️ 詛咒毒霧",
    "specialMechanicDesc": "在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。",
    "storyTwist": "祭壇周圍的黃銅符文亮起暗紅光芒，每拖一回合儀式就更難阻擋。",
    "balanceConfig": {
      "traitorBonusDice": 1,
      "survivorGoal": 7,
      "survivorCheckDC": 5,
      "traitorEngageChance": 0.8,
      "mechCooldown": 2,
      "hazardClearDC": 4,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "按順序蒐集 2 條聖物線索",
        "step2": "前往祭壇房間祝聖並執行驅魔",
        "step3": "完成驅魔儀式即刻獲勝"
      },
      "traitor": {
        "step1": "提前埋伏在祭壇或目標房",
        "step2": "褻瀆儀式現場或擊倒持物者",
        "step3": "破壞儀式或殺光生存者即獲勝"
      }
    }
  },
  {
    "id": "haunt_49",
    "linkedCharacterId": "p1",
    "title": "失控火爐大燉鍋",
    "triggerText": "茶水間的復古銅爐火勢暴漲，像生氣的熱水壺狂冒紅光，全店木板溫度飆升！ 小屋本身像是活過來了一樣，整間店的結構與機關同時失控！",
    "secondaryNpcs": [
      {
        "npcId": "overtime_boss",
        "floor": "ground",
        "x": 0,
        "y": 0
      },
      {
        "npcId": "shop_dog",
        "floor": "upper",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "協力隊員（本劇本無叛徒）",
      "story": "本局沒有叛徒！火爐即將爆沸，大家必須聯手撲滅火源並搶救年糕。",
      "objective": "【無叛徒合作危機】本劇本沒有叛徒！請與所有玩家合作，在 7 輪內累計完成 10 次「協力速度檢定」（擲出 ≥ 5 點）。",
      "specialRule": "【v3.5 專屬機制：💥 房間崩塌】震碎指定房間地板，進出須擲速度檢定，失敗扣 1 肉體。\n每回合火勢向相鄰 1 房蔓延，進入火場需做速度檢定（目標 4+）。",
      "flavorObjective": "若 5 回合內未滅火或全員體力歸零，全店將陷入蒸氣煙霧之中。",
      "winRule": "（本劇本為合作危機模式，無人類叛徒，由系統 AI 每回合驅動反派 NPC 與場地災害。）"
    },
    "survivorGuide": {
      "roleTitle": "滅火器搶險先鋒隊",
      "story": "快帶年糕往一樓安全門移動，同時把泡棉滅火器對準主爐！",
      "objective": "【v3.0 高壓協力】無叛徒！AI 反派 NPC 每輪自動追擊並可發起對抗戰鬥；全隊在限時內完成整備與封印目標即全員獲勝！",
      "specialRule": "【v3.5 專屬機制：💥 房間崩塌】震碎指定房間地板，進出須擲速度檢定，失敗扣 1 肉體。\n抱著年糕一起跑的玩家，所有隊友的士氣檢定獲得 +1 加成。",
      "flavorObjective": "全隊合作完成 3 次力量或速度檢定（目標 5+）關閉火爐並全數撤離。",
      "winRule": "全員合作完成劇本階段目標（進度達標或擊退反派 NPC），且至少 1 位玩家存活。同時須應對 💥 房間崩塌 環境威脅。"
    },
    "coop": true,
    "objectiveConfig": {
      "coop": true,
      "survivorStat": "speed",
      "survivorRollTarget": 5,
      "survivorGoal": 10,
      "survivorActionLabel": "協力速度檢定",
      "traitorStat": null,
      "traitorRollTarget": 4,
      "traitorGoal": 0,
      "traitorActionLabel": null,
      "roundLimit": 7,
      "traitorDiceBonus": 0
    },
    "phaseConfig": {
      "archetype": "coop_crisis",
      "coop": true,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 9,
      "survivor": {
        "prepStat": "speed",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "relicName": "鎮店封印契印",
        "phase2Stat": "speed",
        "phase2Goal": 6,
        "phase2Target": 5,
        "phase2PerRoundCap": 1,
        "phase2BonusDice": 0
      },
      "traitor": null
    },
    "ffa": false,
    "hauntFamily": "coop_crisis",
    "hauntFamilyLabel": "🤝 協力災難本",
    "combatType": "physical",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "collapseRoom",
    "specialMechanicLabel": "💥 房間崩塌",
    "specialMechanicDesc": "震碎指定房間地板，進出須擲速度檢定，失敗扣 1 肉體。",
    "storyTwist": "小屋本身像是活過來了一樣，整間店的結構與機關同時失控！",
    "balanceConfig": {
      "traitorBonusDice": 0,
      "survivorGoal": 7,
      "survivorCheckDC": 4,
      "traitorEngageChance": 0,
      "mechCooldown": 2,
      "hazardClearDC": 4,
      "villainAttacksPerRound": 2,
      "villainHitChance": 0.75
    },
    "stepGuide": {
      "survivor": {
        "step1": "分工處理每 2 回合自動生成的災害",
        "step2": "攜手救回／啟動目標節點並互相助拳",
        "step3": "倒數歸零前完成目標全員生還"
      },
      "traitor": {
        "step1": "（協力災難本：由系統 AI 驅動）",
        "step2": "每 2 回合自動生成災害與反派追擊",
        "step3": "若全員倒下或超時則危機獲勝"
      }
    }
  },
  {
    "id": "haunt_50",
    "linkedCharacterId": "p2",
    "title": "最終章：靈魂總清算",
    "triggerText": "午夜鐘聲敲響最後一下，所有幽靈店員、規則石像、偷吃怪與年糕齊聚一樓，宣布最終決勝局開始！ 空氣裡飄滿螢光孢子與黏膩機油，觸碰者將逐漸被同化。",
    "secondaryNpcs": [
      {
        "npcId": "overtime_boss",
        "floor": "ground",
        "x": 0,
        "y": 0
      },
      {
        "npcId": "ghost_clerk",
        "floor": "upper",
        "x": 0,
        "y": 0
      }
    ],
    "traitorGuide": {
      "roleTitle": "終極幕後店長代理人",
      "story": "你集齊了整間店的蒸汽契約書，準備宣告所有玩家永遠留店加班。",
      "objective": "【v3.0 感染／同化】同格發起對抗戰鬥，透過差值傷害壓垮或同化生存者至 💀 即獲勝！",
      "specialRule": "【v3.5 專屬機制：☠️ 詛咒毒霧】在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。\n每回合你可號令全場任 1 名 NPC 免費執行 1 次額外移動或干擾。",
      "flavorObjective": "啟動終極契約並讓所有生存者敗退或失去逃生資格。",
      "winRule": "達成其中一項即獲勝：① 擊殺指定數量生存者；② 拖過限時回合；③ 善用每回合 1 次的 ☠️ 詛咒毒霧 壓制對手！"
    },
    "survivorGuide": {
      "roleTitle": "傳說中的破關勇者",
      "story": "只要打完這最後一回合，大門的蒸氣鎖就會彈開，迎來嶄新黎明！",
      "objective": "【v3.0 感染／同化】同格即可發起對抗戰鬥抵禦母體！在全員遭感染或覆滅前擊倒叛徒或完成淨化目標！",
      "specialRule": "【v3.5 專屬機制：☠️ 詛咒毒霧】在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。\n所有生存者同在任意樓層最後決戰時，彼此檢定皆獲得 +1 終局加成。",
      "flavorObjective": "收集最後印章，完成 3 次不同屬性的檢定（目標 5+）解除總契約並逃出大門。",
      "winRule": "達成其中一項即獲勝：① 完成劇本核心目標（儀式／逃脫／解毒）；② 同格對抗擊殺叛徒（差值無上限扣至 💀）。注意場地 ☠️ 詛咒毒霧。"
    },
    "coop": false,
    "objectiveConfig": {
      "coop": false,
      "survivorStat": "speed",
      "survivorRollTarget": 4,
      "survivorGoal": 12,
      "survivorActionLabel": "推進解除（速度）",
      "traitorStat": "speed",
      "traitorRollTarget": 4,
      "traitorGoal": 6,
      "traitorActionLabel": "推進作祟（速度）",
      "roundLimit": 9,
      "traitorDiceBonus": 2
    },
    "phaseConfig": {
      "archetype": "speed_chase",
      "coop": false,
      "ffa": false,
      "allowSameRoundTransition": false,
      "roundLimit": 10,
      "survivor": {
        "prepStat": "speed",
        "phase2Stat": "speed",
        "relicName": "降速錨鏈",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "phase2Goal": 7,
        "phase2Target": 5,
        "phase2PerRoundCap": 2,
        "phase2BonusDice": 1
      },
      "traitor": {
        "prepStat": "speed",
        "prepGoal": 2,
        "prepTarget": 4,
        "prepPerRoundCap": 1,
        "attackPool": "physical",
        "attackTarget": 4,
        "attackPerRoundCap": 2,
        "damagePerHit": 1,
        "killGoal": 2,
        "minRangedHitsForKoWin": 3,
        "curseGoal": 6,
        "bonusDice": 2
      }
    },
    "ffa": false,
    "hauntFamily": "infection_spread",
    "hauntFamilyLabel": "🦠 感染同化本",
    "combatType": "physical",
    "allowDirectCombat": true,
    "damageCap": null,
    "specialMechanic": "curseRoom",
    "specialMechanicLabel": "☠️ 詛咒毒霧",
    "specialMechanicDesc": "在房間散佈紫黑毒霧，停留結束回合的生存者扣除 1 精神。",
    "storyTwist": "空氣裡飄滿螢光孢子與黏膩機油，觸碰者將逐漸被同化。",
    "balanceConfig": {
      "traitorBonusDice": 1,
      "survivorGoal": 6,
      "survivorCheckDC": 5,
      "traitorEngageChance": 0.9,
      "mechCooldown": 2,
      "hazardClearDC": 4,
      "villainAttacksPerRound": 0,
      "villainHitChance": 0
    },
    "stepGuide": {
      "survivor": {
        "step1": "避免被貼身接觸並隨時消毒",
        "step2": "點「淨化/拆除」壓制層數並解鎖抗體",
        "step3": "啟動淨化抗體或清除感染源即獲勝"
      },
      "traitor": {
        "step1": "貼近健康生存者散播孢子",
        "step2": "疊滿 4/4 層感染逼對手倒戈變節",
        "step3": "讓生存者全數倒下或倒戈即獲勝"
      }
    }
  }
];
