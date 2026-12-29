/**
 * 次要人物 / NPC 定義檔
 * 每一套作祟劇本（haunts.js）都可以透過 id 召喚這裡的次要人物到地圖上。
 * owner:
 *   - 'traitor'：由叛徒控制移動與台詞
 *   - 'system' ：中立或事件型 NPC（由房主或系統協助操作）
 */
module.exports = {
  ghost_clerk: {
    id: 'ghost_clerk',
    image: 'images/npcs/ghost_clerk.jpg',
    name: '加班店員幽靈',
    avatar: '👻',
    owner: 'traitor',
    speed: 4,
    power: 3,
    hp: 3,
    maxHp: 3,
    description: '[佔位描述] 似乎還在執著結帳前要先清點完每一顆木頭米寶。',
    quotes: [
      '「請問…你們有會員卡嗎？」',
      '「少一顆白色骰子不准回家！」',
      '「低消一杯紅茶，別裝沒看到。」'
    ]
  },
  shop_cat: {
    id: 'shop_cat',
    image: 'images/npcs/shop_cat.jpg',
    name: '鎮店橘貓「胖達」',
    avatar: '🐈',
    owner: 'system',
    speed: 5,
    power: 2,
    hp: 2,
    maxHp: 2,
    description: '[佔位描述] 喜歡直接躺在展開的地圖版塊正中央，移動牠需要意志力。',
    quotes: [
      '「喵。（一腳把你的棋子撥進盒底）」',
      '「呼嚕呼嚕…這塊牌子現在是我的床。」',
      '「（盯著你手上的零食袋）」'
    ]
  },
  rule_golem: {
    id: 'rule_golem',
    image: 'images/npcs/rule_golem.jpg',
    name: '厚重規則書傀儡',
    avatar: '📚',
    owner: 'traitor',
    speed: 3,
    power: 5,
    hp: 4,
    maxHp: 4,
    description: '[佔位描述] 由十幾本沒人看完的德策說明書黏合而成的怪物。',
    quotes: [
      '「根據附錄 B-4，你現在不能笑。」',
      '「先結算這個階段的連鎖觸發！」',
      '「FAQ 已經更新到第 47 版了。」'
    ]
  },
  snack_gremlin: {
    id: 'snack_gremlin',
    image: 'images/npcs/snack_gremlin.jpg',
    name: '掉屑零食妖精',
    avatar: '🍿',
    owner: 'traitor',
    speed: 4,
    power: 3,
    hp: 2,
    maxHp: 2,
    description: '[佔位描述] 專挑剛套好卡套的卡牌留下油膩指紋的恐怖存在。',
    quotes: [
      '「借我摸一下那張閃卡～」',
      '「咔滋咔滋…抱歉掉進你的牌盒了。」',
      '「這杯珍奶快滿出來囉！」'
    ]
  },
  missing_meeple: {
    id: 'missing_meeple',
    image: 'images/npcs/missing_meeple.jpg',
    name: '失蹤米寶軍團',
    avatar: '♟️',
    owner: 'traitor',
    speed: 3,
    power: 4,
    hp: 3,
    maxHp: 3,
    description: '[佔位描述] 歷年來滾到櫃子底下的小木偶，終於集結起來向人類抗議。',
    quotes: [
      '「你知道在沙發縫裡有多黑嗎？」',
      '「別再用備用紅豆替代我了！」',
      '「交出所有盒子裡的夾鏈袋！」'
    ]
  },
  overtime_boss: {
    id: 'overtime_boss',
    image: 'images/npcs/overtime_boss.jpg',
    name: '神祕店長投影',
    avatar: '🕶️',
    owner: 'system',
    speed: 3,
    power: 4,
    hp: 3,
    maxHp: 3,
    description: '[佔位描述] 只會在營業打烊後出現，不停宣布「最後一局囉」的幻影。',
    quotes: [
      '「這局結束真的要收囉…大概。」',
      '「其實地下室還有幾盒沒拆封。」',
      '「贏的人今天可以免洗杯子（誤）。」'
    ]
  }
};
