/**
 * 6 位主要角色設定檔（支援雙面 A / B 兩套可選屬性！）
 * 像經典山中小屋一樣，每位朋友都有兩種形態／屬性配置可以在大廳自由切換。
 *
 * 四項屬性：speed (速度)、might (力量)、sanity (理智)、knowledge (知識)
 * start 對應 track 陣列的起始位置（index 0 為 0，代表崩潰/歸零門檻）
 */
module.exports = [
  {
    id: 'p1',
    image: 'images/characters/p1.jpg',
    name: '加特林',
    roleTag: '[特色待補]',
    avatar: '🔫',
    color: '#e67e22',
    catchphrase: '[口頭禪待補]',
    bio: '[特色簡介待補]',
    hauntId: 'haunt_1',
    variants: {
      A: {
        label: 'A 面｜標準配置',
        note: '速度全員最高、理智稍低、其餘平均',
        stats: {
          speed:     { start: 5, track: [0, 2, 3, 4, 5, 6, 7, 8] },
          might:     { start: 3, track: [0, 2, 2, 3, 4, 5, 5, 6] },
          sanity:    { start: 2, track: [0, 1, 2, 3, 3, 4, 5, 6] },
          knowledge: { start: 3, track: [0, 2, 3, 3, 4, 4, 5, 6] }
        }
      },
      B: {
        label: 'B 面｜另一種面貌',
        note: '[可自訂第二套配置：暫定速度與力量更極端]',
        stats: {
          speed:     { start: 6, track: [0, 3, 4, 4, 5, 6, 7, 8] },
          might:     { start: 3, track: [0, 2, 3, 3, 4, 5, 6, 6] },
          sanity:    { start: 1, track: [0, 1, 2, 2, 3, 4, 4, 5] },
          knowledge: { start: 3, track: [0, 2, 2, 3, 4, 5, 5, 6] }
        }
      }
    }
  },
  {
    id: 'p2',
    image: 'images/characters/p2.jpg',
    name: '陳主任',
    roleTag: '[特色待補]',
    avatar: '📋',
    color: '#e74c3c',
    catchphrase: '[口頭禪待補]',
    bio: '[特色簡介待補]',
    hauntId: 'haunt_2',
    variants: {
      A: {
        label: 'A 面｜標準配置',
        note: '速度力量偏下、理智知識偏上',
        stats: {
          speed:     { start: 2, track: [0, 1, 2, 3, 3, 4, 5, 5] },
          might:     { start: 2, track: [0, 1, 2, 3, 3, 4, 4, 5] },
          sanity:    { start: 4, track: [0, 2, 3, 4, 4, 5, 6, 7] },
          knowledge: { start: 5, track: [0, 3, 3, 4, 4, 5, 6, 7] }
        }
      },
      B: {
        label: 'B 面｜另一種面貌',
        note: '[可自訂第二套配置：暫定理智更高、速度更慢]',
        stats: {
          speed:     { start: 2, track: [0, 1, 2, 2, 3, 4, 4, 5] },
          might:     { start: 2, track: [0, 2, 2, 3, 4, 4, 5, 5] },
          sanity:    { start: 5, track: [0, 3, 3, 4, 5, 5, 6, 7] },
          knowledge: { start: 4, track: [0, 2, 3, 4, 4, 5, 6, 7] }
        }
      }
    }
  },
  {
    id: 'p3',
    image: 'images/characters/p3.jpg',
    name: '何大師',
    roleTag: '[特色待補]',
    avatar: '💪',
    color: '#9b59b6',
    catchphrase: '[口頭禪待補]',
    bio: '[特色簡介待補]',
    hauntId: 'haunt_3',
    variants: {
      A: {
        label: 'A 面｜標準配置',
        note: '力量全員最高、速度略低、理智略高於知識（近平均）',
        stats: {
          speed:     { start: 2, track: [0, 1, 2, 3, 3, 4, 5, 6] },
          might:     { start: 5, track: [0, 3, 4, 4, 5, 6, 7, 8] },
          sanity:    { start: 4, track: [0, 2, 3, 3, 4, 5, 5, 6] },
          knowledge: { start: 3, track: [0, 2, 2, 3, 4, 4, 5, 6] }
        }
      },
      B: {
        label: 'B 面｜另一種面貌',
        note: '[可自訂第二套配置：暫定純力量壓制型]',
        stats: {
          speed:     { start: 2, track: [0, 1, 2, 2, 3, 4, 5, 5] },
          might:     { start: 6, track: [0, 3, 4, 5, 5, 6, 7, 8] },
          sanity:    { start: 3, track: [0, 2, 2, 3, 4, 5, 6, 6] },
          knowledge: { start: 3, track: [0, 2, 2, 3, 3, 4, 5, 6] }
        }
      }
    }
  },
  {
    id: 'p4',
    image: 'images/characters/p4.jpg',
    name: '熊貓男',
    roleTag: '[特色待補]',
    avatar: '🐼',
    color: '#3498db',
    catchphrase: '[口頭禪待補]',
    bio: '[特色簡介待補]',
    hauntId: 'haunt_4',
    variants: {
      A: {
        label: 'A 面｜標準配置',
        note: '速度力量稍高、理智知識稍低',
        stats: {
          speed:     { start: 4, track: [0, 2, 3, 3, 4, 5, 5, 6] },
          might:     { start: 4, track: [0, 2, 3, 3, 4, 5, 6, 6] },
          sanity:    { start: 2, track: [0, 1, 2, 3, 3, 4, 5, 5] },
          knowledge: { start: 2, track: [0, 1, 2, 3, 3, 4, 4, 5] }
        }
      },
      B: {
        label: 'B 面｜另一種面貌',
        note: '[可自訂第二套配置：暫定更偏體能衝鋒型]',
        stats: {
          speed:     { start: 5, track: [0, 2, 3, 4, 5, 5, 6, 7] },
          might:     { start: 4, track: [0, 2, 3, 4, 4, 5, 6, 7] },
          sanity:    { start: 2, track: [0, 1, 2, 2, 3, 4, 4, 5] },
          knowledge: { start: 1, track: [0, 1, 2, 2, 3, 4, 4, 5] }
        }
      }
    }
  },
  {
    id: 'p5',
    image: 'images/characters/p5.jpg',
    name: '海尼根',
    roleTag: '[特色待補]',
    avatar: '🍺',
    color: '#2ecc71',
    catchphrase: '[口頭禪待補]',
    bio: '[特色簡介待補]',
    hauntId: 'haunt_5',
    variants: {
      A: {
        label: 'A 面｜標準配置',
        note: '力量全員最低、速度普通、理智全員最高、知識稍高',
        stats: {
          speed:     { start: 3, track: [0, 2, 2, 3, 4, 4, 5, 6] },
          might:     { start: 1, track: [0, 1, 1, 2, 2, 3, 4, 4] },
          sanity:    { start: 5, track: [0, 3, 4, 4, 5, 6, 7, 8] },
          knowledge: { start: 4, track: [0, 2, 3, 3, 4, 5, 6, 6] }
        }
      },
      B: {
        label: 'B 面｜另一種面貌',
        note: '[可自訂第二套配置：暫定精神力更滿、知識平均]',
        stats: {
          speed:     { start: 3, track: [0, 2, 3, 3, 4, 5, 5, 6] },
          might:     { start: 1, track: [0, 1, 1, 2, 2, 3, 3, 4] },
          sanity:    { start: 6, track: [0, 3, 4, 5, 5, 6, 7, 8] },
          knowledge: { start: 3, track: [0, 2, 3, 3, 4, 5, 5, 6] }
        }
      }
    }
  },
  {
    id: 'p6',
    image: 'images/characters/p6.jpg',
    name: '右手靜',
    roleTag: '[特色待補]',
    avatar: '✋',
    color: '#f1c40f',
    catchphrase: '[口頭禪待補]',
    bio: '[特色簡介待補]',
    hauntId: 'haunt_6',
    variants: {
      A: {
        label: 'A 面｜標準配置',
        note: '速度稍高、力量平均、理智稍低、知識偏高',
        stats: {
          speed:     { start: 4, track: [0, 2, 3, 3, 4, 5, 6, 6] },
          might:     { start: 3, track: [0, 2, 2, 3, 4, 4, 5, 6] },
          sanity:    { start: 2, track: [0, 1, 2, 3, 3, 4, 5, 5] },
          knowledge: { start: 4, track: [0, 2, 3, 4, 4, 5, 6, 7] }
        }
      },
      B: {
        label: 'B 面｜另一種面貌',
        note: '[可自訂第二套配置：暫定智力特化型]',
        stats: {
          speed:     { start: 3, track: [0, 2, 3, 3, 4, 5, 5, 6] },
          might:     { start: 3, track: [0, 2, 2, 3, 3, 4, 5, 6] },
          sanity:    { start: 2, track: [0, 1, 2, 2, 3, 4, 5, 5] },
          knowledge: { start: 5, track: [0, 3, 3, 4, 5, 5, 6, 7] }
        }
      }
    }
  }
];
