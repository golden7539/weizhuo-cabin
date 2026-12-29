/**
 * 預兆房間 × 預兆卡 → 作祟劇本對應表（13 × 13 = 169 格）
 * 完整覆蓋全部 50 個劇本（haunt_1 ～ haunt_50），每個劇本皆可由對應的房間與預兆卡自動觸發。
 */
const HAUNT_MATRIX = {
  "r_gacha": {
    "omn_anonymous_mask": "haunt_1",
    "omn_cracked_hourglass": "haunt_2",
    "omn_last_piece": "haunt_3",
    "omn_self_winding_meeple": "haunt_4",
    "omn_ledger_of_debts": "haunt_5",
    "omn_brass_bell": "haunt_6",
    "omn_misprint_card": "haunt_7",
    "omn_haunted_scorepad": "haunt_8",
    "om_x01": "haunt_9",
    "om_x02": "haunt_10",
    "om_x03": "haunt_11",
    "om_x04": "haunt_12",
    "om_x05": "haunt_13"
  },
  "r_vip_a": {
    "omn_anonymous_mask": "haunt_14",
    "omn_cracked_hourglass": "haunt_15",
    "omn_last_piece": "haunt_16",
    "omn_self_winding_meeple": "haunt_17",
    "omn_ledger_of_debts": "haunt_18",
    "omn_brass_bell": "haunt_19",
    "omn_misprint_card": "haunt_20",
    "omn_haunted_scorepad": "haunt_21",
    "om_x01": "haunt_22",
    "om_x02": "haunt_23",
    "om_x03": "haunt_24",
    "om_x04": "haunt_25",
    "om_x05": "haunt_26"
  },
  "r_escape_remnant": {
    "omn_anonymous_mask": "haunt_27",
    "omn_cracked_hourglass": "haunt_28",
    "omn_last_piece": "haunt_29",
    "omn_self_winding_meeple": "haunt_30",
    "omn_ledger_of_debts": "haunt_31",
    "omn_brass_bell": "haunt_32",
    "omn_misprint_card": "haunt_33",
    "omn_haunted_scorepad": "haunt_34",
    "om_x01": "haunt_35",
    "om_x02": "haunt_36",
    "om_x03": "haunt_37",
    "om_x04": "haunt_38",
    "om_x05": "haunt_39"
  },
  "r_boss_room": {
    "omn_anonymous_mask": "haunt_40",
    "omn_cracked_hourglass": "haunt_41",
    "omn_last_piece": "haunt_42",
    "omn_self_winding_meeple": "haunt_43",
    "omn_ledger_of_debts": "haunt_44",
    "omn_brass_bell": "haunt_45",
    "omn_misprint_card": "haunt_46",
    "omn_haunted_scorepad": "haunt_47",
    "om_x01": "haunt_48",
    "om_x02": "haunt_49",
    "om_x03": "haunt_50",
    "om_x04": "haunt_1",
    "om_x05": "haunt_2"
  },
  "r_unopened": {
    "omn_anonymous_mask": "haunt_3",
    "omn_cracked_hourglass": "haunt_4",
    "omn_last_piece": "haunt_5",
    "omn_self_winding_meeple": "haunt_6",
    "omn_ledger_of_debts": "haunt_7",
    "omn_brass_bell": "haunt_8",
    "omn_misprint_card": "haunt_9",
    "omn_haunted_scorepad": "haunt_10",
    "om_x01": "haunt_11",
    "om_x02": "haunt_12",
    "om_x03": "haunt_13",
    "om_x04": "haunt_14",
    "om_x05": "haunt_15"
  },
  "r_secret_table": {
    "omn_anonymous_mask": "haunt_16",
    "omn_cracked_hourglass": "haunt_17",
    "omn_last_piece": "haunt_18",
    "omn_self_winding_meeple": "haunt_19",
    "omn_ledger_of_debts": "haunt_20",
    "omn_brass_bell": "haunt_21",
    "omn_misprint_card": "haunt_22",
    "omn_haunted_scorepad": "haunt_23",
    "om_x01": "haunt_24",
    "om_x02": "haunt_25",
    "om_x03": "haunt_26",
    "om_x04": "haunt_27",
    "om_x05": "haunt_28"
  },
  "rx_16": {
    "omn_anonymous_mask": "haunt_29",
    "omn_cracked_hourglass": "haunt_30",
    "omn_last_piece": "haunt_31",
    "omn_self_winding_meeple": "haunt_32",
    "omn_ledger_of_debts": "haunt_33",
    "omn_brass_bell": "haunt_34",
    "omn_misprint_card": "haunt_35",
    "omn_haunted_scorepad": "haunt_36",
    "om_x01": "haunt_37",
    "om_x02": "haunt_38",
    "om_x03": "haunt_39",
    "om_x04": "haunt_40",
    "om_x05": "haunt_41"
  },
  "rx_17": {
    "omn_anonymous_mask": "haunt_42",
    "omn_cracked_hourglass": "haunt_43",
    "omn_last_piece": "haunt_44",
    "omn_self_winding_meeple": "haunt_45",
    "omn_ledger_of_debts": "haunt_46",
    "omn_brass_bell": "haunt_47",
    "omn_misprint_card": "haunt_48",
    "omn_haunted_scorepad": "haunt_49",
    "om_x01": "haunt_50",
    "om_x02": "haunt_1",
    "om_x03": "haunt_2",
    "om_x04": "haunt_3",
    "om_x05": "haunt_4"
  },
  "rx_18": {
    "omn_anonymous_mask": "haunt_5",
    "omn_cracked_hourglass": "haunt_6",
    "omn_last_piece": "haunt_7",
    "omn_self_winding_meeple": "haunt_8",
    "omn_ledger_of_debts": "haunt_9",
    "omn_brass_bell": "haunt_10",
    "omn_misprint_card": "haunt_11",
    "omn_haunted_scorepad": "haunt_12",
    "om_x01": "haunt_13",
    "om_x02": "haunt_14",
    "om_x03": "haunt_15",
    "om_x04": "haunt_16",
    "om_x05": "haunt_17"
  },
  "rx_19": {
    "omn_anonymous_mask": "haunt_18",
    "omn_cracked_hourglass": "haunt_19",
    "omn_last_piece": "haunt_20",
    "omn_self_winding_meeple": "haunt_21",
    "omn_ledger_of_debts": "haunt_22",
    "omn_brass_bell": "haunt_23",
    "omn_misprint_card": "haunt_24",
    "omn_haunted_scorepad": "haunt_25",
    "om_x01": "haunt_26",
    "om_x02": "haunt_27",
    "om_x03": "haunt_28",
    "om_x04": "haunt_29",
    "om_x05": "haunt_30"
  },
  "rx_20": {
    "omn_anonymous_mask": "haunt_31",
    "omn_cracked_hourglass": "haunt_32",
    "omn_last_piece": "haunt_33",
    "omn_self_winding_meeple": "haunt_34",
    "omn_ledger_of_debts": "haunt_35",
    "omn_brass_bell": "haunt_36",
    "omn_misprint_card": "haunt_37",
    "omn_haunted_scorepad": "haunt_38",
    "om_x01": "haunt_39",
    "om_x02": "haunt_40",
    "om_x03": "haunt_41",
    "om_x04": "haunt_42",
    "om_x05": "haunt_43"
  },
  "rx_21": {
    "omn_anonymous_mask": "haunt_44",
    "omn_cracked_hourglass": "haunt_45",
    "omn_last_piece": "haunt_46",
    "omn_self_winding_meeple": "haunt_47",
    "omn_ledger_of_debts": "haunt_48",
    "omn_brass_bell": "haunt_49",
    "omn_misprint_card": "haunt_50",
    "omn_haunted_scorepad": "haunt_1",
    "om_x01": "haunt_2",
    "om_x02": "haunt_3",
    "om_x03": "haunt_4",
    "om_x04": "haunt_5",
    "om_x05": "haunt_6"
  },
  "rx_22": {
    "omn_anonymous_mask": "haunt_7",
    "omn_cracked_hourglass": "haunt_8",
    "omn_last_piece": "haunt_9",
    "omn_self_winding_meeple": "haunt_10",
    "omn_ledger_of_debts": "haunt_11",
    "omn_brass_bell": "haunt_12",
    "omn_misprint_card": "haunt_13",
    "omn_haunted_scorepad": "haunt_14",
    "om_x01": "haunt_15",
    "om_x02": "haunt_16",
    "om_x03": "haunt_17",
    "om_x04": "haunt_18",
    "om_x05": "haunt_19"
  }
};

const HAUNT_FALLBACK_ORDER = ["haunt_1", "haunt_2", "haunt_3", "haunt_4", "haunt_5", "haunt_6", "haunt_7", "haunt_8", "haunt_9", "haunt_10", "haunt_11", "haunt_12", "haunt_13", "haunt_14", "haunt_15", "haunt_16", "haunt_17", "haunt_18", "haunt_19", "haunt_20", "haunt_21", "haunt_22", "haunt_23", "haunt_24", "haunt_25", "haunt_26", "haunt_27", "haunt_28", "haunt_29", "haunt_30", "haunt_31", "haunt_32", "haunt_33", "haunt_34", "haunt_35", "haunt_36", "haunt_37", "haunt_38", "haunt_39", "haunt_40", "haunt_41", "haunt_42", "haunt_43", "haunt_44", "haunt_45", "haunt_46", "haunt_47", "haunt_48", "haunt_49", "haunt_50"];

function resolveHauntId(roomId, omenCardId) {
  if (roomId && omenCardId && HAUNT_MATRIX[roomId] && HAUNT_MATRIX[roomId][omenCardId]) {
    return HAUNT_MATRIX[roomId][omenCardId];
  }
  // 若非預兆房觸發或未知組合，依字串雜湊穩定對應到 50 本劇本之一
  const key = `${roomId || 'unknown'}|${omenCardId || 'unknown'}`;
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  return HAUNT_FALLBACK_ORDER[hash % HAUNT_FALLBACK_ORDER.length];
}

module.exports = { HAUNT_MATRIX, resolveHauntId };
