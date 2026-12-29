/**
 * 6 套對應 6 位主要角色的專屬作祟劇本（骨架版）
 * 之後你想好每位朋友的特色與劇本故事，只要改這裡就好！
 */
module.exports = [
  {
    id: 'haunt_1',
    linkedCharacterId: 'p1',
    title: '劇本 1：[加特林 專屬] 劇本名稱待定',
    triggerText: '[作祟開場演出待補]',
    secondaryNpcs: [
      { npcId: 'rule_golem', floor: 'ground', x: 0, y: 0 },
      { npcId: 'ghost_clerk', floor: 'upper', x: 0, y: 0 }
    ],
    traitorGuide: {
      roleTitle: '叛徒：加特林',
      story: '[加特林黑化故事待補]',
      objective: '[叛徒勝利條件待補]',
      specialRule: '[叛徒特殊能力待補]'
    },
    survivorGuide: {
      roleTitle: '生存者陣營',
      story: '[生存者開場故事待補]',
      objective: '[生存者勝利條件待補]',
      specialRule: '[生存者提示待補]'
    }
  },
  {
    id: 'haunt_2',
    linkedCharacterId: 'p2',
    title: '劇本 2：[陳主任 專屬] 劇本名稱待定',
    triggerText: '[作祟開場演出待補]',
    secondaryNpcs: [
      { npcId: 'snack_gremlin', floor: 'ground', x: 0, y: 0 },
      { npcId: 'shop_dog', floor: 'ground', x: 0, y: 0 }
    ],
    traitorGuide: {
      roleTitle: '叛徒：陳主任',
      story: '[陳主任黑化故事待補]',
      objective: '[叛徒勝利條件待補]',
      specialRule: '[叛徒特殊能力待補]'
    },
    survivorGuide: {
      roleTitle: '生存者陣營',
      story: '[生存者開場故事待補]',
      objective: '[生存者勝利條件待補]',
      specialRule: '[生存者提示待補]'
    }
  },
  {
    id: 'haunt_3',
    linkedCharacterId: 'p3',
    title: '劇本 3：[何大師 專屬] 劇本名稱待定',
    triggerText: '[作祟開場演出待補]',
    secondaryNpcs: [
      { npcId: 'missing_meeple', floor: 'basement', x: 0, y: 0 },
      { npcId: 'ghost_clerk', floor: 'ground', x: 0, y: 0 }
    ],
    traitorGuide: {
      roleTitle: '叛徒：何大師',
      story: '[何大師黑化故事待補]',
      objective: '[叛徒勝利條件待補]',
      specialRule: '[叛徒特殊能力待補]'
    },
    survivorGuide: {
      roleTitle: '生存者陣營',
      story: '[生存者開場故事待補]',
      objective: '[生存者勝利條件待補]',
      specialRule: '[生存者提示待補]'
    }
  },
  {
    id: 'haunt_4',
    linkedCharacterId: 'p4',
    title: '劇本 4：[熊貓男 專屬] 劇本名稱待定',
    triggerText: '[作祟開場演出待補]',
    secondaryNpcs: [
      { npcId: 'rule_golem', floor: 'upper', x: 0, y: 0 },
      { npcId: 'overtime_boss', floor: 'basement', x: 0, y: 0 }
    ],
    traitorGuide: {
      roleTitle: '叛徒：熊貓男',
      story: '[熊貓男黑化故事待補]',
      objective: '[叛徒勝利條件待補]',
      specialRule: '[叛徒特殊能力待補]'
    },
    survivorGuide: {
      roleTitle: '生存者陣營',
      story: '[生存者開場故事待補]',
      objective: '[生存者勝利條件待補]',
      specialRule: '[生存者提示待補]'
    }
  },
  {
    id: 'haunt_5',
    linkedCharacterId: 'p5',
    title: '劇本 5：[海尼根 專屬] 劇本名稱待定',
    triggerText: '[作祟開場演出待補]',
    secondaryNpcs: [
      { npcId: 'overtime_boss', floor: 'ground', x: 0, y: 0 },
      { npcId: 'shop_dog', floor: 'upper', x: 0, y: 0 }
    ],
    traitorGuide: {
      roleTitle: '叛徒：海尼根',
      story: '[海尼根黑化故事待補]',
      objective: '[叛徒勝利條件待補]',
      specialRule: '[叛徒特殊能力待補]'
    },
    survivorGuide: {
      roleTitle: '生存者陣營',
      story: '[生存者開場故事待補]',
      objective: '[生存者勝利條件待補]',
      specialRule: '[生存者提示待補]'
    }
  },
  {
    id: 'haunt_6',
    linkedCharacterId: 'p6',
    title: '劇本 6：[右手靜 專屬] 劇本名稱待定',
    triggerText: '[作祟開場演出待補]',
    secondaryNpcs: [
      { npcId: 'ghost_clerk', floor: 'ground', x: 0, y: 0 },
      { npcId: 'missing_meeple', floor: 'upper', x: 0, y: 0 },
      { npcId: 'snack_gremlin', floor: 'basement', x: 0, y: 0 }
    ],
    traitorGuide: {
      roleTitle: '叛徒：右手靜',
      story: '[右手靜黑化故事待補]',
      objective: '[叛徒勝利條件待補]',
      specialRule: '[叛徒特殊能力待補]'
    },
    survivorGuide: {
      roleTitle: '生存者陣營',
      story: '[生存者開場故事待補]',
      objective: '[生存者勝利條件待補]',
      specialRule: '[生存者提示待補]'
    }
  }
];
