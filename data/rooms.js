/**
 * 廢棄桌遊店「圍桌小屋」房間板塊（全房間已附插圖 + 部分房間特殊功能）
 * floor: 'upper' (二樓包廂區) | 'ground' (一樓營業區) | 'basement' (地下室倉儲區)
 * cardType: 'event' (事件) | 'item' (道具) | 'omen' (預兆) | null
 * special: 特殊房間互動按鈕（id, label, description, oncePerPlayer）
 */
const STARTING_ROOMS = [
  {
    id: 'start_ground',
    image: 'images/rooms/start_ground.jpg',
    name: '一樓營業大廳',
    floor: 'ground',
    x: 0,
    y: 0,
    icon: '🏪',
    cardType: null,
    description: '燈管閃爍、桌子排滿灰塵的大廳。樓梯可通往二樓與地下室。',
    isStairs: true,
    special: null
  },
  {
    id: 'start_upper',
    image: 'images/rooms/start_upper.jpg',
    name: '二樓包廂走廊',
    floor: 'upper',
    x: 0,
    y: 0,
    icon: '🚪',
    cardType: null,
    description: '寫著「客滿」卻門窗緊閉的二樓走廊，空氣裡有一股淡淡的炸物味。',
    isStairs: true,
    special: null
  },
  {
    id: 'start_basement',
    image: 'images/rooms/start_basement.jpg',
    name: '地下室倉儲口',
    floor: 'basement',
    x: 0,
    y: 0,
    icon: '📦',
    cardType: null,
    description: '堆滿紙箱與空白卡盒的潮濕地下室，偶爾會傳來骰子滾動的聲音。',
    isStairs: true,
    special: null
  }
];

const ROOM_DECK = [
  // 一樓營業區
  {
    id: 'r_counter',
    image: 'images/rooms/r_counter.jpg',
    name: '落灰櫃檯',
    floors: ['ground'],
    icon: '🧾',
    cardType: 'item',
    description: '收銀機旁放著半本寫滿塗鴉的預約本。',
    special: null
  },
  {
    id: 'r_snack_bar',
    image: 'images/rooms/r_snack_bar.jpg',
    name: '停電飲料吧台',
    floors: ['ground'],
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
    image: 'images/rooms/r_gacha.jpg',
    name: '壞掉的扭蛋機',
    floors: ['ground'],
    icon: '🎰',
    cardType: 'omen',
    description: '投幣孔卡著一顆發光的奇怪十面骰。',
    special: null
  },
  {
    id: 'r_display_wall',
    image: 'images/rooms/r_display_wall.jpg',
    name: '二手寄賣牆',
    floors: ['ground'],
    icon: '🛒',
    cardType: 'item',
    description: '標價寫著「佛心價，缺件不退」的舊盒子山。',
    special: null
  },
  {
    id: 'r_table_1',
    image: 'images/rooms/r_table_1.jpg',
    name: '靠窗派對桌',
    floors: ['ground'],
    icon: '🪑',
    cardType: 'event',
    description: '桌上鋪著一張被飲料浸濕的狼人殺身分牌。',
    special: null
  },
  {
    id: 'r_sleeve_shelf',
    image: 'images/rooms/r_sleeve_shelf.jpg',
    name: '卡套與配件區',
    floors: ['ground', 'basement'],
    icon: '🗂️',
    cardType: 'item',
    description: '滿滿都是 65x90，但偏偏沒有你要的尺寸。',
    special: null
  },

  // 二樓包廂區
  {
    id: 'r_vip_a',
    image: 'images/rooms/r_vip_a.jpg',
    name: '隔音豪華包廂 A',
    floors: ['upper'],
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
    image: 'images/rooms/r_vip_b.jpg',
    name: '冷氣漏水包廂 B',
    floors: ['upper'],
    icon: '💧',
    cardType: 'event',
    description: '水滴精準落在重策遊戲的版圖正中央。',
    special: null
  },
  {
    id: 'r_escape_remnant',
    image: 'images/rooms/r_escape_remnant.jpg',
    name: '密室逃脫殘骸',
    floors: ['upper'],
    icon: '🔐',
    cardType: 'omen',
    description: '密碼鎖還開著，但裡面的提示紙被寫滿吐槽。',
    special: null
  },
  {
    id: 'r_manga_corner',
    image: 'images/rooms/r_manga_corner.jpg',
    name: '舊漫畫與說明書角',
    floors: ['upper', 'ground'],
    icon: '📖',
    cardType: 'item',
    description: '翻開書櫃竟然掉出一本全英文的首刷說明書。',
    special: null
  },
  {
    id: 'r_balcony',
    image: 'images/rooms/r_balcony.jpg',
    name: '堆滿紙箱的陽台',
    floors: ['upper'],
    icon: '🌬️',
    cardType: 'event',
    description: '晚風吹過，某個塑膠袋發出像鬼叫的摩擦聲。',
    special: null
  },
  {
    id: 'r_board_wall',
    image: 'images/rooms/r_board_wall.jpg',
    name: '戰績白板室',
    floors: ['upper'],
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
    image: 'images/rooms/r_boss_room.jpg',
    name: '店長神秘小房間',
    floors: ['basement'],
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
    image: 'images/rooms/r_lost_dice.jpg',
    name: '失蹤骰子坑',
    floors: ['basement'],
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
    image: 'images/rooms/r_unopened.jpg',
    name: '絕版未拆封禁區',
    floors: ['basement'],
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
    image: 'images/rooms/r_fuse_box.jpg',
    name: '老舊總電箱',
    floors: ['basement'],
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
    image: 'images/rooms/r_trash_heap.jpg',
    name: '破盒回收堆',
    floors: ['basement', 'ground'],
    icon: '🗑️',
    cardType: 'event',
    description: '一個空的遊戲盒裡似乎有什麼東西剛剛動了一下。',
    special: null
  },
  {
    id: 'r_secret_table',
    image: 'images/rooms/r_secret_table.jpg',
    name: '地下秘密長桌',
    floors: ['basement'],
    icon: '🕯️',
    cardType: 'omen',
    description: '點著電子蠟燭的長桌，椅子剛好擺了六張。',
    special: null
  }
];

module.exports = { STARTING_ROOMS, ROOM_DECK };
