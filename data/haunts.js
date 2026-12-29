/**
 * 6 套對應 6 位主要角色的專屬作祟劇本（骨架版）
 *
 * 隱藏資訊保護機制：
 * - server.js 只會把 `traitorGuide` 傳給叛徒本人
 * - server.js 只會把 `survivorGuide` 傳給生存者
 * - `secondaryNpcs` 會在作祟開始時自動召喚到地圖上
 */
module.exports = [
  {
    id: 'haunt_1',
    linkedCharacterId: 'p1',
    title: '劇本 1：[朋友 1 專屬] 無止盡的規則裁決',
    triggerText: '整間店的擴音器突然響起翻書聲，一本厚得不像話的規則書啪地掉在櫃檯上…',
    secondaryNpcs: [
      { npcId: 'rule_golem', floor: 'ground', x: 0, y: 0 },
      { npcId: 'ghost_clerk', floor: 'upper', x: 0, y: 0 }
    ],
    traitorGuide: {
      roleTitle: '你就是叛徒（規則支配者）',
      story: '[佔位故事：填入朋友 1 的搞笑黑化原因，例如因為大家都不看說明書所以崩潰。]',
      objective: '[叛徒勝利條件，例：操控「厚重規則書傀儡」讓 2 位生存者的理智歸零，或守住規則書 5 回合。]',
      specialRule: '[叛徒特殊能力，例：每回合可移動 NPC 並宣告一條搞笑新規則。]'
    },
    survivorGuide: {
      roleTitle: '生存者陣營',
      story: '[佔位故事：大家必須在被 FAQ 淹沒之前找出真正的簡明規則卡。]',
      objective: '[生存者勝利條件，例：前往地下室進行知識檢定，集齊 3 次成功即可封印傀儡。]',
      specialRule: '[生存者提示，例：善用道具卡或分工引開次要人物。]'
    }
  },
  {
    id: 'haunt_2',
    linkedCharacterId: 'p2',
    title: '劇本 2：[朋友 2 專屬] 終極宵夜爭奪戰',
    triggerText: '燈光一暗，空氣中突然飄來濃濃的炸雞與洋芋片香氣，但桌上什麼都沒有…',
    secondaryNpcs: [
      { npcId: 'snack_gremlin', floor: 'ground', x: 0, y: 0 },
      { npcId: 'shop_cat', floor: 'ground', x: 0, y: 0 }
    ],
    traitorGuide: {
      roleTitle: '你就是叛徒（零食囤積狂）',
      story: '[佔位故事：填入朋友 2 的搞笑黑化原因。]',
      objective: '[叛徒勝利條件，例：帶著「掉屑零食妖精」搜刮 3 間房間並安全抵達一樓大廳。]',
      specialRule: '[叛徒特殊能力，例：與生存者同格時可逼對方進行速度檢定搶道具。]'
    },
    survivorGuide: {
      roleTitle: '生存者陣營',
      story: '[佔位故事：絕不能讓卡套被油膩的手指沾到！]',
      objective: '[生存者勝利條件，例：安撫「鎮店橘貓」並完成 2 次力量檢定阻止叛徒。]',
      specialRule: '[生存者提示，例：卡套類道具可提供保護效果。]'
    }
  },
  {
    id: 'haunt_3',
    linkedCharacterId: 'p3',
    title: '劇本 3：[朋友 3 專屬] 零點詛咒',
    triggerText: '店裡所有骰子同時開始震動，全部整齊地翻到了空白的零點面…',
    secondaryNpcs: [
      { npcId: 'missing_meeple', floor: 'basement', x: 0, y: 0 },
      { npcId: 'ghost_clerk', floor: 'ground', x: 0, y: 0 }
    ],
    traitorGuide: {
      roleTitle: '你就是叛徒（骰運復仇者）',
      story: '[佔位故事：填入朋友 3 總是骰出 0 點而引發的詛咒。]',
      objective: '[叛徒勝利條件，例：操控「失蹤米寶軍團」包圍生存者，直到所有人逃不出大樓。]',
      specialRule: '[叛徒特殊能力，例：每回合可讓 1 位生存者的下一次檢定少擲 1 顆骰。]'
    },
    survivorGuide: {
      roleTitle: '生存者陣營',
      story: '[佔位故事：趁骰運還沒徹底歸零前，找出地下室的正常骰子！]',
      objective: '[生存者勝利條件，例：在地下室進行檢定，合計骰出 6 點以上即可解除詛咒。]',
      specialRule: '[生存者提示，例：多人待在同一樓層可以互相協助。]'
    }
  },
  {
    id: 'haunt_4',
    linkedCharacterId: 'p4',
    title: '劇本 4：[朋友 4 專屬] 四小時重策地獄',
    triggerText: '大門啪地自動反鎖，門上出現一張紙條：「沒跑完計分表不准離開。」',
    secondaryNpcs: [
      { npcId: 'rule_golem', floor: 'upper', x: 0, y: 0 },
      { npcId: 'overtime_boss', floor: 'basement', x: 0, y: 0 }
    ],
    traitorGuide: {
      roleTitle: '你就是叛徒（重策傳教士）',
      story: '[佔位故事：填入朋友 4 硬要開冷門超長桌遊的執念。]',
      objective: '[叛徒勝利條件，例：在生存者逃出前，讓叛徒或 NPC 在 3 個樓層完成設置。]',
      specialRule: '[叛徒特殊能力，例：可用「神祕店長投影」傳話干擾大家。]'
    },
    survivorGuide: {
      roleTitle: '生存者陣營',
      story: '[佔位故事：再不逃走就要從天黑算分算到天亮了！]',
      objective: '[生存者勝利條件，例：收集關鍵提示並回到一樓營業大廳解鎖大門。]',
      specialRule: '[生存者提示，例：速度與知識是本劇本的關鍵屬性。]'
    }
  },
  {
    id: 'haunt_5',
    linkedCharacterId: 'p5',
    title: '劇本 5：[朋友 5 專屬] 時間凍結之謎',
    triggerText: '牆上的掛鐘突然開始倒轉，但每走一格就傳來「再給我十秒…」的回音。',
    secondaryNpcs: [
      { npcId: 'overtime_boss', floor: 'ground', x: 0, y: 0 },
      { npcId: 'shop_cat', floor: 'upper', x: 0, y: 0 }
    ],
    traitorGuide: {
      roleTitle: '你就是叛徒（回合拖延者）',
      story: '[佔位故事：填入朋友 5 思考超久的傳奇事蹟。]',
      objective: '[叛徒勝利條件，例：成功拖過 6 個大回合，或讓所有生存者無法離開地下室。]',
      specialRule: '[叛徒特殊能力，例：每回合一次，可指定一位生存者原地多停 1 次思考。]'
    },
    survivorGuide: {
      roleTitle: '生存者陣營',
      story: '[佔位故事：快點找到沙漏打破這場無限長考！]',
      objective: '[生存者勝利條件，例：在時間結束前抵達二樓或地下室完成指定檢定。]',
      specialRule: '[生存者提示，例：行動順序與分工最關鍵。]'
    }
  },
  {
    id: 'haunt_6',
    linkedCharacterId: 'p6',
    title: '劇本 6：[朋友 6 專屬] 誰才是真正的好人？',
    triggerText: '所有人的手機同時跳出一則訊息：「你們之中，有人從第一回合就在演戲。」',
    secondaryNpcs: [
      { npcId: 'ghost_clerk', floor: 'ground', x: 0, y: 0 },
      { npcId: 'missing_meeple', floor: 'upper', x: 0, y: 0 },
      { npcId: 'snack_gremlin', floor: 'basement', x: 0, y: 0 }
    ],
    traitorGuide: {
      roleTitle: '你就是叛徒（嘴砲影帝）',
      story: '[佔位故事：填入朋友 6 最會演戲與帶風向的經典場面。]',
      objective: '[叛徒勝利條件，例：利用三個樓層的 NPC 製造混亂並完成秘密儀式。]',
      specialRule: '[叛徒特殊能力，例：可隨時對 NPC 下達移動與台詞指令。]'
    },
    survivorGuide: {
      roleTitle: '生存者陣營',
      story: '[佔位故事：千萬別信他的「我這輪真的是好人」！]',
      objective: '[生存者勝利條件，例：聯手檢定成功 3 次，揭穿影帝的真面目。]',
      specialRule: '[生存者提示，例：注意哪個樓層突然聚集太多次要人物。]'
    }
  }
];
