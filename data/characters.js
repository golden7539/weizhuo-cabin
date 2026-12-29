/**
 * 6 位主要角色設定檔
 * 之後只要把這裡的暱稱、稱號、口頭禪、簡介與屬性軌換成你的朋友資料即可！
 * 四項屬性：speed (速度)、might (力量)、sanity (理智)、knowledge (知識)
 * index 對應 tracks 陣列的起始位置（0 ~ 7，0 為最低崩潰/淘汰門檻）
 */
module.exports = [
  {
    id: 'p1',
    name: '[朋友 1 暱稱]',
    roleTag: '[招牌稱號，例：規則警察]',
    avatar: '🧑🏻‍💼',
    color: '#e67e22',
    catchphrase: '[口頭禪，例：先看清楚說明書第三頁！]',
    bio: '[朋友 1 的搞笑特色簡介]',
    hauntId: 'haunt_1',
    stats: {
      speed:     { start: 3, track: [0, 2, 3, 3, 4, 4, 5, 6] },
      might:     { start: 3, track: [0, 2, 2, 3, 4, 4, 5, 6] },
      sanity:    { start: 4, track: [0, 2, 3, 4, 5, 5, 6, 7] },
      knowledge: { start: 4, track: [0, 3, 3, 4, 5, 6, 6, 7] }
    }
  },
  {
    id: 'p2',
    name: '[朋友 2 暱稱]',
    roleTag: '[招牌稱號，例：搶食大師]',
    avatar: '🧑🏻‍🍳',
    color: '#e74c3c',
    catchphrase: '[口頭禪，例：欸這包洋芋片誰的？]',
    bio: '[朋友 2 的搞笑特色簡介]',
    hauntId: 'haunt_2',
    stats: {
      speed:     { start: 4, track: [0, 3, 3, 4, 5, 5, 6, 7] },
      might:     { start: 4, track: [0, 3, 4, 4, 5, 6, 6, 7] },
      sanity:    { start: 3, track: [0, 2, 2, 3, 4, 4, 5, 6] },
      knowledge: { start: 3, track: [0, 2, 3, 3, 4, 4, 5, 6] }
    }
  },
  {
    id: 'p3',
    name: '[朋友 3 暱稱]',
    roleTag: '[招牌稱號，例：骰運災難]',
    avatar: '🎲',
    color: '#9b59b6',
    catchphrase: '[口頭禪，例：不可能又是零點吧！]',
    bio: '[朋友 3 的搞笑特色簡介]',
    hauntId: 'haunt_3',
    stats: {
      speed:     { start: 4, track: [0, 2, 3, 4, 4, 5, 6, 7] },
      might:     { start: 3, track: [0, 2, 3, 3, 4, 5, 5, 6] },
      sanity:    { start: 4, track: [0, 2, 3, 4, 5, 6, 6, 7] },
      knowledge: { start: 3, track: [0, 2, 2, 3, 4, 4, 5, 6] }
    }
  },
  {
    id: 'p4',
    name: '[朋友 4 暱稱]',
    roleTag: '[招牌稱號，例：冷門推廣員]',
    avatar: '🧐',
    color: '#3498db',
    catchphrase: '[口頭禪，例：這盒重策只玩四小時而已]',
    bio: '[朋友 4 的搞笑特色簡介]',
    hauntId: 'haunt_4',
    stats: {
      speed:     { start: 3, track: [0, 2, 2, 3, 4, 4, 5, 6] },
      might:     { start: 3, track: [0, 2, 3, 3, 4, 4, 5, 6] },
      sanity:    { start: 4, track: [0, 2, 3, 4, 5, 5, 6, 7] },
      knowledge: { start: 4, track: [0, 3, 4, 4, 5, 6, 7, 7] }
    }
  },
  {
    id: 'p5',
    name: '[朋友 5 暱稱]',
    roleTag: '[招牌稱號，例：拖台錢冠軍]',
    avatar: '🐢',
    color: '#2ecc71',
    catchphrase: '[口頭禪，例：等等再給我十秒鐘想一下…]',
    bio: '[朋友 5 的搞笑特色簡介]',
    hauntId: 'haunt_5',
    stats: {
      speed:     { start: 3, track: [0, 2, 2, 3, 3, 4, 5, 6] },
      might:     { start: 4, track: [0, 2, 3, 4, 5, 5, 6, 7] },
      sanity:    { start: 4, track: [0, 3, 3, 4, 5, 5, 6, 7] },
      knowledge: { start: 3, track: [0, 2, 3, 3, 4, 5, 6, 6] }
    }
  },
  {
    id: 'p6',
    name: '[朋友 6 暱稱]',
    roleTag: '[招牌稱號，例：嘴砲影帝]',
    avatar: '🎭',
    color: '#f1c40f',
    catchphrase: '[口頭禪，例：我發誓我這輪真的是好人！]',
    bio: '[朋友 6 的搞笑特色簡介]',
    hauntId: 'haunt_6',
    stats: {
      speed:     { start: 4, track: [0, 3, 3, 4, 4, 5, 6, 7] },
      might:     { start: 3, track: [0, 2, 2, 3, 4, 4, 5, 6] },
      sanity:    { start: 4, track: [0, 3, 4, 4, 5, 6, 6, 7] },
      knowledge: { start: 3, track: [0, 2, 3, 4, 4, 5, 5, 6] }
    }
  }
];
