/**
 * 廢棄桌遊店「圍桌小屋」房間板塊（v0.6）
 *
 * 初始地塊拓撲：
 * - 一樓 (ground)：
 *     (0,  0) 入口門口 (玩家出生點)
 *     (0, -1) 一樓營業大廳 (位於門口與樓梯中間)
 *     (0, -2) 二樓樓梯 (僅連接二樓 (0,0)，無法直接通往地下室！)
 * - 二樓 (upper)：
 *     (0,  0) 二樓包廂走廊 (僅連接一樓樓梯 (0,-2))
 * - 地下室 (basement)：
 *     (0,  0) 地下室倉儲口 (需探索出「老舊貨梯」或「塌陷的木地板」才能下去！)
 *
 * weight: 抽牌權重（預設 1；老舊貨梯與塌陷木地板設為 4，提高提早開出地下室入口的機率）
 */
const STARTING_ROOMS = [
  {
    id: 'start_entrance',
    doors: { N: true, E: false, S: false, W: false },
    image: 'images/rooms/start_entrance.jpg',
    name: '入口門口',
    floor: 'ground',
    x: 0,
    y: 0,
    icon: '🚪',
    cardType: null,
    triggered: true,
    description: '廢棄桌遊店的大門，你們剛推開門走進來。往前走就是一樓營業大廳。',
    isStairs: false,
    special: null,
    connectsTo: null
  },
  {
    id: 'start_ground',
    doors: { N: true, E: true, S: true, W: true },
    image: 'images/rooms/start_ground.jpg',
    name: '一樓營業大廳',
    floor: 'ground',
    x: 0,
    y: -1,
    icon: '🏪',
    cardType: null,
    triggered: true,
    description: '位於門口與二樓樓梯之間的大廳，桌子排滿灰塵，燈管偶爾閃爍。',
    isStairs: false,
    special: null,
    connectsTo: null
  },
  {
    id: 'start_stairs',
    doors: { N: true, E: true, S: true, W: true },
    image: 'images/rooms/start_stairs.jpg',
    name: '二樓樓梯',
    floor: 'ground',
    x: 0,
    y: -2,
    icon: '🪜',
    cardType: null,
    triggered: true,
    description: '通往二樓包廂區的木造旋轉樓梯，黃銅扶手已經生鏽。',
    isStairs: true,
    special: null,
    connectsTo: { floor: 'upper', x: 0, y: 0, label: '走樓梯上二樓' }
  },
  {
    id: 'start_upper',
    doors: { N: true, E: true, S: true, W: true },
    image: 'images/rooms/start_upper.jpg',
    name: '二樓包廂走廊',
    floor: 'upper',
    x: 0,
    y: 0,
    icon: '🏛️',
    cardType: null,
    triggered: true,
    description: '寫著「客滿」卻門窗緊閉的二樓走廊，空氣裡有一股淡淡的炸物味。',
    isStairs: true,
    special: null,
    connectsTo: { floor: 'ground', x: 0, y: -2, label: '走樓梯回一樓' }
  },
  {
    id: 'start_basement',
    doors: { N: true, E: true, S: true, W: true },
    image: 'images/rooms/start_basement.jpg',
    name: '地下室倉儲口',
    floor: 'basement',
    x: 0,
    y: 0,
    icon: '📦',
    cardType: null,
    triggered: true,
    description: '堆滿紙箱與空白卡盒的潮濕地下室。唯有透過「老舊貨梯」或「塌陷的木地板」才能抵達這裡！',
    isStairs: false,
    special: null,
    connectsTo: null
  }
];

const ROOM_DECK = [
  // ★ 高機率地下室通道房間（weight: 4）
  {
    id: 'r_elevator',
    doors: { N: true, E: false, S: true, W: false },
    image: 'images/rooms/r_elevator.jpg',
    name: '老舊貨梯',
    floors: ['ground', 'upper'],
    weight: 4,
    icon: '🛗',
    cardType: null,
    description: '一台嘎吱作響的黃銅鐵籠貨梯，拉下鐵桿就能直達地下室倉儲口！',
    isStairs: true,
    special: null,
    connectsTo: { floor: 'basement', x: 0, y: 0, label: '搭貨梯去地下室' }
  },
  {
    id: 'r_collapsed_floor',
    doors: { N: true, E: true, S: true, W: false },
    image: 'images/rooms/r_collapsed_floor.jpg',
    name: '塌陷的木地板',
    floors: ['ground', 'upper'],
    weight: 4,
    icon: '🕳️',
    cardType: 'event',
    description: '腳下木板突然喀嚓一聲裂開！破洞下方正好通往地下室倉儲口。',
    isStairs: true,
    special: null,
    connectsTo: { floor: 'basement', x: 0, y: 0, label: '從破洞滑去地下室' }
  },

  // 一樓營業區
  {
    id: 'r_counter',
    doors: { N: true, E: true, S: true, W: false },
    image: 'images/rooms/r_counter.jpg',
    name: '落灰櫃檯',
    floors: ['ground'],
    weight: 1,
    icon: '🧾',
    cardType: 'item',
    description: '收銀機旁放著半本寫滿塗鴉的預約本。',
    special: null
  },
  {
    id: 'r_snack_bar',
    doors: { N: false, E: true, S: true, W: true },
    image: 'images/rooms/r_snack_bar.jpg',
    name: '停電飲料吧台',
    floors: ['ground'],
    weight: 1,
    icon: '🧋',
    cardType: 'event',
    description: '桌上還擺著不知放了幾年的半杯珍珠奶茶。',
    special: {
      id: 'drink_boba',
      label: '喝口神秘珍奶',
      description: '50% 機率竟然超好喝（理智 +1），50% 機率珍珠硬得像骰子（理智 -1）。',
      oncePerPlayer: true
    }
  },
  {
    id: 'r_gacha',
    doors: { N: true, E: false, S: true, W: false },
    image: 'images/rooms/r_gacha.jpg',
    name: '壞掉的扭蛋機',
    floors: ['ground'],
    weight: 1,
    icon: '🎰',
    cardType: 'omen',
    description: '投幣孔卡著一顆發光的奇怪十面骰。',
    special: null
  },
  {
    id: 'r_display_wall',
    doors: { N: true, E: true, S: false, W: false },
    image: 'images/rooms/r_display_wall.jpg',
    name: '二手寄賣牆',
    floors: ['ground'],
    weight: 1,
    icon: '🛒',
    cardType: 'item',
    description: '標價寫著「佛心價，缺件不退」的舊盒子山。',
    special: null
  },
  {
    id: 'r_table_1',
    doors: { N: true, E: true, S: true, W: true },
    image: 'images/rooms/r_table_1.jpg',
    name: '靠窗派對桌',
    floors: ['ground'],
    weight: 1,
    icon: '🪑',
    cardType: 'event',
    description: '桌上鋪著一張被飲料浸濕的狼人殺身分牌。',
    special: null
  },
  {
    id: 'r_sleeve_shelf',
    doors: { N: true, E: true, S: true, W: false },
    image: 'images/rooms/r_sleeve_shelf.jpg',
    name: '卡套與配件區',
    floors: ['ground', 'basement'],
    weight: 1,
    icon: '🗂️',
    cardType: 'item',
    description: '滿滿都是 65x90，但偏偏沒有你要的尺寸。',
    special: null
  },

  // 二樓包廂區
  {
    id: 'r_vip_a',
    doors: { N: false, E: false, S: true, W: false },
    image: 'images/rooms/r_vip_a.jpg',
    name: '隔音豪華包廂 A',
    floors: ['upper'],
    weight: 1,
    icon: '🛋️',
    cardType: 'omen',
    description: '沙發縫裡卡著數不清的硬幣、米寶與發票。',
    special: {
      id: 'nap_sofa',
      label: '沙發小睡充電',
      description: '每人每場限一次：稍微瞇一下，理智 +1。',
      oncePerPlayer: true
    }
  },
  {
    id: 'r_vip_b',
    doors: { N: true, E: true, S: false, W: false },
    image: 'images/rooms/r_vip_b.jpg',
    name: '冷氣漏水包廂 B',
    floors: ['upper'],
    weight: 1,
    icon: '💧',
    cardType: 'event',
    description: '水滴精準落在重策遊戲的版圖正中央。',
    special: null
  },
  {
    id: 'r_escape_remnant',
    doors: { N: true, E: false, S: true, W: false },
    image: 'images/rooms/r_escape_remnant.jpg',
    name: '密室逃脫殘骸',
    floors: ['upper'],
    weight: 1,
    icon: '🔐',
    cardType: 'omen',
    description: '密碼鎖還開著，但裡面的提示紙被寫滿吐槽。',
    special: null
  },
  {
    id: 'r_manga_corner',
    doors: { N: true, E: true, S: true, W: false },
    image: 'images/rooms/r_manga_corner.jpg',
    name: '舊漫畫與說明書角',
    floors: ['upper', 'ground'],
    weight: 1,
    icon: '📖',
    cardType: 'item',
    description: '翻開書櫃竟然掉出一本全英文的首刷說明書。',
    special: null
  },
  {
    id: 'r_balcony',
    doors: { N: false, E: false, S: true, W: false },
    image: 'images/rooms/r_balcony.jpg',
    name: '堆滿紙箱的陽台',
    floors: ['upper'],
    weight: 1,
    icon: '🌬️',
    cardType: 'event',
    description: '晚風吹過，某個塑膠袋發出像鬼叫的摩擦聲。',
    special: null
  },
  {
    id: 'r_board_wall',
    doors: { N: false, E: true, S: true, W: false },
    image: 'images/rooms/r_board_wall.jpg',
    name: '戰績白板室',
    floors: ['upper'],
    weight: 1,
    icon: '📊',
    cardType: 'event',
    description: '上面用紅筆寫著「禁止再玩某款友情破壞遊戲」。',
    special: {
      id: 'study_board',
      label: '研究戰績黑歷史',
      description: '每人每場限一次：偷學到致勝套路，知識 +1。',
      oncePerPlayer: true
    }
  },

  // 地下室倉儲區
  {
    id: 'r_boss_room',
    doors: { N: false, E: false, S: true, W: false },
    image: 'images/rooms/r_boss_room.jpg',
    name: '店長神秘小房間',
    floors: ['basement'],
    weight: 1,
    icon: '🕵️',
    cardType: 'omen',
    description: '牆上貼滿了所有常客的「黑歷史勝率表」。',
    special: {
      id: 'peek_deck',
      label: '偷看庫存清單',
      description: '偷看牌堆最上方即將被探索的房間名稱（僅記錄於行動紀錄）。',
      oncePerPlayer: false
    }
  },
  {
    id: 'r_lost_dice',
    doors: { N: true, E: true, S: true, W: true },
    image: 'images/rooms/r_lost_dice.jpg',
    name: '失蹤骰子坑',
    floors: ['basement'],
    weight: 1,
    icon: '🎲',
    cardType: 'item',
    description: '地板塌了一角，底下閃爍著上百顆失蹤的骰子。',
    special: {
      id: 'grab_lucky_die',
      label: '撈一顆幸運骰',
      description: '每人每場限一次：手感大爆發，速度 +1。',
      oncePerPlayer: true
    }
  },
  {
    id: 'r_unopened',
    doors: { N: false, E: false, S: true, W: false },
    image: 'images/rooms/r_unopened.jpg',
    name: '絕版未拆封禁區',
    floors: ['basement'],
    weight: 1,
    icon: '✨',
    cardType: 'omen',
    description: '膠膜完好無損的典藏盒，讓人理智值微微動搖。',
    special: {
      id: 'touch_mint_box',
      label: '忍不住摸一盒',
      description: '每人每場限一次：理智 -1，但立刻額外抽一張道具卡！',
      oncePerPlayer: true
    }
  },
  {
    id: 'r_fuse_box',
    doors: { N: true, E: true, S: false, W: false },
    image: 'images/rooms/r_fuse_box.jpg',
    name: '老舊總電箱',
    floors: ['basement'],
    weight: 1,
    icon: '⚡',
    cardType: 'event',
    description: '貼著一張紙條：「跳電時不要用頭撞它」。',
    special: {
      id: 'slap_fuse_box',
      label: '拍一下總電箱',
      description: '每人每場限一次：擲 3 顆知識骰，總點數 ≥ 3 速度 +1，否則理智 -1。',
      oncePerPlayer: true
    }
  },
  {
    id: 'r_trash_heap',
    doors: { N: true, E: true, S: true, W: false },
    image: 'images/rooms/r_trash_heap.jpg',
    name: '破盒回收堆',
    floors: ['basement', 'ground'],
    weight: 1,
    icon: '🗑️',
    cardType: 'event',
    description: '一個空的遊戲盒裡似乎有什麼東西剛剛動了一下。',
    special: null
  },
  {
    id: 'r_secret_table',
    doors: { N: true, E: false, S: true, W: false },
    image: 'images/rooms/r_secret_table.jpg',
    name: '地下秘密長桌',
    floors: ['basement'],
    weight: 1,
    icon: '🕯️',
    cardType: 'omen',
    description: '點著電子蠟燭的長桌，椅子剛好擺了六張。',
    special: null
  }
,
  {"id": "rx_01", "name": "齒輪迎賓廊", "icon": "⚙️", "floors": ["ground"], "doors": {"N": true, "E": true, "S": true, "W": true}, "weight": 1, "cardType": null, "description": "黃銅地墊磨得發亮，壁上小齒輪偶爾卡頓作響，空氣中飄著陳年紙盒與機油香。", "image": "images/rooms/rx_01.jpg", "special": null},
  {"id": "rx_02", "name": "灰塵展示廊", "icon": "🖼️", "floors": ["ground", "upper"], "doors": {"N": true, "E": false, "S": true, "W": false}, "weight": 1, "cardType": null, "description": "兩側玻璃櫃歪斜陳列著泛黃桌遊盒，蒸汽管道在天花板低聲嘶嘶吐著白霧。", "image": "images/rooms/rx_02.jpg", "special": null},
  {"id": "rx_03", "name": "傾斜的棋具閣樓", "icon": "♟️", "floors": ["upper"], "doors": {"N": false, "E": true, "S": true, "W": false}, "weight": 1, "cardType": null, "description": "傾斜的樑木下堆滿無蓋棋盒與木製米寶，灰塵隨微弱氣閥聲在光束裡打轉。", "image": "images/rooms/rx_03.jpg", "special": null},
  {"id": "rx_04", "name": "停擺吧台轉角", "icon": "☕", "floors": ["ground"], "doors": {"N": true, "E": true, "S": false, "W": true}, "weight": 1, "cardType": null, "description": "半圓銅皮吧台早已停業，壓力表指針停在零，卻還留著幾個沒收走的玻璃杯。", "image": "images/rooms/rx_04.jpg", "special": null},
  {"id": "rx_05", "name": "管道維修走道", "icon": "🔧", "floors": ["basement"], "doors": {"N": true, "E": true, "S": true, "W": false}, "weight": 1, "cardType": null, "description": "斑駁紅磚牆纏滿溫熱的銅管與指示燈，踩過鐵格柵地板時總會傳出清脆回音。", "image": "images/rooms/rx_05.jpg", "special": null},
  {"id": "rx_06", "name": "漏氣茶水間", "icon": "🫖", "floors": ["ground", "upper"], "doors": {"N": true, "E": false, "S": true, "W": true}, "weight": 1, "cardType": null, "description": "小巧流理台的蒸汽壺仍微微漏氣，發條攪拌匙孤零零躺在褪色馬克杯旁邊。", "image": "images/rooms/rx_06.jpg", "special": null},
  {"id": "rx_07", "name": "蒸汽鬆餅廚房", "icon": "🧇", "floors": ["ground", "basement"], "doors": {"N": true, "E": true, "S": true, "W": false}, "weight": 1, "cardType": "event", "description": "生鏽的鬆餅機突然吐出一團白煙，焦糖味混著鐵鏽味在狹窄廚房裡瀰漫開來。", "image": "images/rooms/rx_07.jpg", "special": null},
  {"id": "rx_08", "name": "轟鳴鍋爐機房", "icon": "🔥", "floors": ["basement"], "doors": {"N": true, "E": true, "S": false, "W": false}, "weight": 1, "cardType": "event", "description": "圓滾滾的矮胖鍋爐發出像打鼾般的轟鳴，黃銅洩壓閥每隔幾秒就噗哧噴氣。", "image": "images/rooms/rx_08.jpg", "special": null},
  {"id": "rx_09", "name": "歪斜骰塔畫室", "icon": "🎨", "floors": ["upper"], "doors": {"N": true, "E": false, "S": true, "W": true}, "weight": 1, "cardType": "event", "description": "畫架上的桌遊海報沾滿油彩，幾座歪斜的木製骰塔正隨著地板震動輕輕搖晃。", "image": "images/rooms/rx_09.jpg", "special": null},
  {"id": "rx_10", "name": "晃蕩桌腳工作坊", "icon": "🛠️", "floors": ["basement", "ground"], "doors": {"N": true, "E": true, "S": true, "W": true}, "weight": 1, "cardType": "event", "description": "長桌上散落螺絲起子、木楔與發條零件，半修好的桌腳機械臂偶爾抽動一下。", "image": "images/rooms/rx_10.jpg", "special": null},
  {"id": "rx_11", "name": "發條洗杯槽室", "icon": "🫧", "floors": ["basement"], "doors": {"N": true, "E": false, "S": false, "W": false}, "weight": 1, "cardType": "event", "description": "狹窄水槽堆滿黏著糖漿的遊戲杯，自動刷杯發條偶爾失控地咔嗒空轉個不停。", "image": "images/rooms/rx_11.jpg", "special": null},
  {"id": "rx_12", "name": "爆米花壓力艙", "icon": "🍿", "floors": ["ground"], "doors": {"N": false, "E": true, "S": true, "W": true}, "weight": 1, "cardType": "event", "description": "圓頂爆米花機像迷你潛水艇般嗡嗡作響，玻璃罩內黏著幾顆焦黑的陳年玉米。", "image": "images/rooms/rx_12.jpg", "special": null},
  {"id": "rx_13", "name": "規則書迷宮廊", "icon": "📖", "floors": ["upper", "ground"], "doors": {"N": true, "E": true, "S": true, "W": false}, "weight": 1, "cardType": "event", "description": "成排說明書被訂成搖晃的矮牆，轉角處偶爾傳來紙頁自己翻動的沙沙細響。", "image": "images/rooms/rx_13.jpg", "special": null},
  {"id": "rx_14", "name": "磁吸籌碼測試室", "icon": "🧲", "floors": ["basement", "upper"], "doors": {"N": false, "E": false, "S": true, "W": true}, "weight": 1, "cardType": "event", "description": "實驗台上架著銅線圈與彩繪籌碼，指針表瘋狂跳動，彷彿有什麼在偷偷吸磁。", "image": "images/rooms/rx_14.jpg", "special": null},
  {"id": "rx_15", "name": "搖晃氣壓觀景台", "icon": "🧭", "floors": ["upper"], "doors": {"N": false, "E": true, "S": true, "W": false}, "weight": 1, "cardType": "event", "description": "凸出的鐵窗外霧氣瀰漫，牆上的黃銅氣壓計正發出急促卻可愛的嘀嗒警報聲。", "image": "images/rooms/rx_15.jpg", "special": null},
  {"id": "rx_16", "name": "幽光骰魂小教堂", "icon": "🕯️", "floors": ["upper", "ground"], "doors": {"N": true, "E": false, "S": true, "W": false}, "weight": 1, "cardType": "omen", "description": "彩繪玻璃拼出二十面骰圖樣，幽藍煤氣燈照著空蕩長椅，氣氛莊嚴又帶點怪。", "image": "images/rooms/rx_16.jpg", "special": null},
  {"id": "rx_17", "name": "絕版密藏室", "icon": "🔐", "floors": ["basement"], "doors": {"N": false, "E": false, "S": true, "W": false}, "weight": 1, "cardType": "omen", "description": "鐵門後方藏著積灰的絕版盒海，角落一盞小油燈無風自晃，像在等人開箱。", "image": "images/rooms/rx_17.jpg", "special": null},
  {"id": "rx_18", "name": "滴答說明書圖書角", "icon": "📚", "floors": ["upper"], "doors": {"N": true, "E": true, "S": false, "W": true}, "weight": 1, "cardType": "omen", "description": "扶手椅旁的落地鐘只走不報時，厚重規則書攤開在桌，紅筆圈出詭異註記。", "image": "images/rooms/rx_18.jpg", "special": null},
  {"id": "rx_19", "name": "鏽蝕黑膠音樂廳", "icon": "🎺", "floors": ["ground", "upper"], "doors": {"N": true, "E": true, "S": true, "W": true}, "weight": 1, "cardType": "omen", "description": "巨大的銅喇叭留聲機蒙著灰塵，唱針卻仍輕輕摩挲黑膠，傳出走音的圓舞曲。", "image": "images/rooms/rx_19.jpg", "special": null},
  {"id": "rx_20", "name": "冷凝零件儲藏窖", "icon": "📦", "floors": ["basement"], "doors": {"N": true, "E": false, "S": false, "W": true}, "weight": 1, "cardType": "omen", "description": "潮濕的磚窖裡整齊碼著貼標鐵箱，冷凝水珠順著銅管滴答落在發霉計分紙上。", "image": "images/rooms/rx_20.jpg", "special": null},
  {"id": "rx_21", "name": "銅鏡換裝試玩室", "icon": "🪞", "floors": ["upper", "basement"], "doors": {"N": true, "E": false, "S": true, "W": false}, "weight": 1, "cardType": "omen", "description": "雕花銅鏡裡映出桌遊試玩桌，但鏡中的米寶位置，似乎總比桌上多出那麼一顆。", "image": "images/rooms/rx_21.jpg", "special": null},
  {"id": "rx_22", "name": "沉睡店長祈願龕", "icon": "🪙", "floors": ["ground", "basement"], "doors": {"N": false, "E": true, "S": false, "W": true}, "weight": 1, "cardType": "omen", "description": "矮櫃供著戴護目鏡的店長玩偶，前方小銅盤裡不知何時被人放了一枚舊硬幣。", "image": "images/rooms/rx_22.jpg", "special": null}
];

module.exports = { STARTING_ROOMS, ROOM_DECK };
