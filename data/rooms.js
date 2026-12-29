/**
 * 廢棄桌遊店「圍桌小屋」房間板塊
 * floor: 'upper' (二樓包廂區) | 'ground' (一樓營業區) | 'basement' (地下室倉儲區)
 * cardType: 'event' (事件) | 'item' (道具) | 'omen' (預兆) | null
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
    isStairs: true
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
    isStairs: true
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
    isStairs: true
  }
];

const ROOM_DECK = [
  // 一樓營業區
  { id: 'r_counter', name: '落灰櫃檯', floors: ['ground'], icon: '🧾', cardType: 'item', description: '收銀機旁放著半本寫滿塗鴉的預約本。' },
  { id: 'r_snack_bar', name: '停電飲料吧台', floors: ['ground'], icon: '🧋', cardType: 'event', description: '桌上還擺著不知放了幾年的半杯珍珠奶茶。' },
  { id: 'r_gacha', name: '壞掉的扭蛋機', floors: ['ground'], icon: '🎰', cardType: 'omen', description: '投幣孔卡著一顆發光的奇怪十面骰。' },
  { id: 'r_display_wall', name: '二手寄賣牆', floors: ['ground'], icon: '🛒', cardType: 'item', description: '標價寫著「佛心價，缺件不退」的舊盒子山。' },
  { id: 'r_table_1', name: '靠窗派對桌', floors: ['ground'], icon: '🪑', cardType: 'event', description: '桌上鋪著一張被飲料浸濕的狼人殺身分牌。' },
  { id: 'r_sleeve_shelf', name: '卡套與配件區', floors: ['ground', 'basement'], icon: '🗂️', cardType: 'item', description: '滿滿都是 65x90，但偏偏沒有你要的尺寸。' },

  // 二樓包廂區
  { id: 'r_vip_a', name: '隔音豪華包廂 A', floors: ['upper'], icon: '🛋️', cardType: 'omen', description: '沙發縫裡卡著數不清的硬幣、米寶與發票。' },
  { id: 'r_vip_b', name: '冷氣漏水包廂 B', floors: ['upper'], icon: '💧', cardType: 'event', description: '水滴精準落在重策遊戲的版圖正中央。' },
  { id: 'r_escape_remnant', name: '密室逃脫殘骸', floors: ['upper'], icon: '🔐', cardType: 'omen', description: '密碼鎖還開著，但裡面的提示紙被寫滿吐槽。' },
  { id: 'r_manga_corner', name: '舊漫畫與說明書角', floors: ['upper', 'ground'], icon: '📖', cardType: 'item', description: '翻開書櫃竟然掉出一本全英文的首刷說明書。' },
  { id: 'r_balcony', name: '堆滿紙箱的陽台', floors: ['upper'], icon: '🌬️', cardType: 'event', description: '晚風吹過，某個塑膠袋發出像鬼叫的摩擦聲。' },
  { id: 'r_board_wall', name: '戰績白板室', floors: ['upper'], icon: '📊', cardType: 'event', description: '上面用紅筆寫著「禁止再玩某款友情破壞遊戲」。' },

  // 地下室倉儲區
  { id: 'r_boss_room', name: '店長神秘小房間', floors: ['basement'], icon: '🕵️', cardType: 'omen', description: '牆上貼滿了所有常客的「黑歷史勝率表」。' },
  { id: 'r_lost_dice', name: '失蹤骰子坑', floors: ['basement'], icon: '🎲', cardType: 'item', description: '地板塌了一角，底下閃爍著上百顆失蹤的骰子。' },
  { id: 'r_unopened', name: '絕版未拆封禁區', floors: ['basement'], icon: '✨', cardType: 'omen', description: '膠膜完好無損的典藏盒，讓人理智值微微動搖。' },
  { id: 'r_fuse_box', name: '老舊總電箱', floors: ['basement'], icon: '⚡', cardType: 'event', description: '貼著一張紙條：「跳電時不要用頭撞它」。' },
  { id: 'r_trash_heap', name: '破盒回收堆', floors: ['basement', 'ground'], icon: '🗑️', cardType: 'event', description: '一個空的遊戲盒裡似乎有什麼東西剛剛動了一下。' },
  { id: 'r_secret_table', name: '地下秘密長桌', floors: ['basement'], icon: '🕯️', cardType: 'omen', description: '點著電子蠟燭的長桌，椅子剛好擺了六張。' }
];

module.exports = { STARTING_ROOMS, ROOM_DECK };
