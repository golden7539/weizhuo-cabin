/**
 * 廢棄桌遊店「圍桌小屋」卡牌庫（v2.0：三軌效果——直接刻度 / 肉體與精神自選分配 / 純擲骰加減）
 */
module.exports = {
  "event": [
    {
      "id": "evt_expired_coupon",
      "name": "過期八折券",
      "icon": "🎫",
      "text": "一張從破沙發縫彈出來的蒸汽列印折價券，邊角還在冒熱氣，但有效期寫著十年前。",
      "effect": "被自己莫名其妙的拾荒成就感鼓舞，速度刻度 +1。",
      "autoEffect": [
        {
          "kind": "track",
          "stat": "speed",
          "delta": 1
        }
      ]
    },
    {
      "id": "evt_runaway_timer",
      "name": "失控的銅製沙漏",
      "icon": "⏳",
      "text": "櫃台旁的蒸氣沙漏突然發出火車汽笛聲，鐵砂以不合理的速度往上倒流。",
      "effect": "腳步被節奏打亂，但看懂了齒輪刻度：速度刻度 -1、知識刻度 +1。",
      "autoEffect": [
        {
          "kind": "track",
          "stat": "speed",
          "delta": -1
        },
        {
          "kind": "track",
          "stat": "knowledge",
          "delta": 1
        }
      ]
    },
    {
      "id": "evt_dice_avalanche",
      "name": "二十面骰雪崩",
      "icon": "🎲",
      "text": "貨架頂層的黃銅骰桶翻了，幾百顆金屬骰子像冰雹一樣滾過你的腳背。",
      "effect": "挨了幾下硬傷但逃得夠快：肉體 -1（自選速度或力量），速度刻度 +1。",
      "autoEffect": [
        {
          "kind": "choice",
          "pool": "physical",
          "delta": -1,
          "label": "骰雨硬傷"
        },
        {
          "kind": "track",
          "stat": "speed",
          "delta": 1
        }
      ]
    },
    {
      "id": "evt_moldy_rulebook",
      "name": "發霉的厚版說明書",
      "icon": "📖",
      "text": "你翻開一本重得像鍋爐門的初版規則書，裡面的錯字多到像在唸某種古老咒語。",
      "effect": "意外讀懂隱藏條款：精神 +1（自選理智或知識）。",
      "autoEffect": [
        {
          "kind": "choice",
          "pool": "mental",
          "delta": 1,
          "label": "隱藏條款"
        }
      ]
    },
    {
      "id": "evt_boiler_burp",
      "name": "鍋爐打了個飽嗝",
      "icon": "💨",
      "text": "牆角的老舊暖氣管噴出一團帶著爆米花焦香味的灰白蒸氣，直接糊了你一臉。",
      "effect": "蒸氣撲面激發本能：肉體 +1（自選速度或力量）。",
      "autoEffect": [
        {
          "kind": "choice",
          "pool": "physical",
          "delta": 1,
          "label": "腎上腺素飆升"
        }
      ]
    },
    {
      "id": "evt_lost_meeple",
      "name": "找不到米寶的哀號",
      "icon": "🧍",
      "text": "遠處傳來一聲撕心裂肺的「誰拿走了我的紅色工人」，隨即只剩齒輪空轉的回音。",
      "effect": "一股桌遊怨念纏上你：精神 -2（自選分配於理智或知識）。",
      "autoEffect": [
        {
          "kind": "choice",
          "pool": "mental",
          "delta": -2,
          "label": "桌遊怨念"
        }
      ]
    },
    {
      "id": "evt_sticky_sleeve",
      "name": "黏成一塊的卡套",
      "icon": "🃏",
      "text": "你踩到地板上一攤神秘的糖漿與機油混合物，鞋子發出撕膠帶般的聲音。",
      "effect": "雙腳像黏在桌墊上：速度刻度 -1。",
      "autoEffect": [
        {
          "kind": "track",
          "stat": "speed",
          "delta": -1
        }
      ]
    },
    {
      "id": "evt_free_refill",
      "name": "無人看管的汽水閥",
      "icon": "🥤",
      "text": "吧台後方的黃銅拉桿居然還能擠出有氣的沙士，泡沫一路噴到天花板管線上。",
      "effect": "喝完渾身來勁：肉體 +1（自選速度或力量）。",
      "autoEffect": [
        {
          "kind": "choice",
          "pool": "physical",
          "delta": 1,
          "label": "沙士提振"
        }
      ]
    },
    {
      "id": "evt_gear_chime",
      "name": "整點報時的布穀鳥齒輪",
      "icon": "🕰️",
      "text": "牆上壞掉的掛鐘突然彈出一隻戴護目鏡的木頭鳥，喊了一聲「該收桌了」就縮回去。",
      "effect": "莫名讓人安心又清醒：精神 +1（自選理智或知識）。",
      "autoEffect": [
        {
          "kind": "choice",
          "pool": "mental",
          "delta": 1,
          "label": "報時安心"
        }
      ]
    },
    {
      "id": "evt_phantom_referee",
      "name": "幽靈裁判的突襲抽查",
      "icon": "📋",
      "text": "空氣中浮現一只黃銅夾板與紅筆，上面潦草地寫著：「現在進行無預警擲骰檢定。」",
      "effect": "知識檢定（3+）：成功無事發生；失敗則承認沒讀規則，精神 -1（自選理智或知識）。",
      "autoRoll": {
        "stat": "knowledge",
        "target": 3,
        "onPass": [],
        "onFail": [
          {
            "kind": "choice",
            "pool": "mental",
            "delta": -1,
            "label": "沒讀規則的羞愧"
          }
        ],
        "passText": "順利通過幽靈裁判抽查！",
        "failText": "被紅筆打了個叉，精神 -1（自選理智或知識）！"
      }
    },
    {
      "id": "ev_x01",
      "name": "會打噴嚏的排氣管",
      "icon": "💨",
      "text": "角落生鏽的黃銅排氣管吸飽了木屑，突然朝你猛打一個超大噴嚏，白煙混著骰子碎片撲面而來。",
      "effect": "速度檢定（3+）：失敗時被嗆得滑倒，肉體 -1（自選速度或力量）。",
      "autoRoll": {
        "stat": "speed",
        "target": 3,
        "onPass": [],
        "onFail": [
          {
            "kind": "choice",
            "pool": "physical",
            "delta": -1,
            "label": "排氣管嗆傷"
          }
        ],
        "passText": "靈活躲過排氣管噴嚏！",
        "failText": "被嗆得後退滑倒，肉體 -1（自選速度或力量）！"
      }
    },
    {
      "id": "ev_x02",
      "name": "倒轉的營業中掛牌",
      "icon": "🪧",
      "text": "門把上的木牌自己啪嗒翻回「營業中」，裡頭的齒輪鐘立刻跟著加快兩倍轉速，彷彿老闆隨時會衝出來。",
      "effect": "莫名緊張地挺直背脊：理智刻度 +1。",
      "autoEffect": [
        {
          "kind": "track",
          "stat": "sanity",
          "delta": 1
        }
      ]
    },
    {
      "id": "ev_x03",
      "name": "卡住的扭蛋機",
      "icon": "🫧",
      "text": "一台靠蒸汽驅動的復古扭蛋機咕嚕作響，透明球殼裡似乎卡著一顆發光的金屬限定棋子。",
      "effect": "力量檢定（4+）：成功獲得力量刻度 +1；失敗時被拉桿彈到，肉體 -1（自選速度或力量）。",
      "autoRoll": {
        "stat": "might",
        "target": 4,
        "onPass": [
          {
            "kind": "track",
            "stat": "might",
            "delta": 1
          }
        ],
        "onFail": [
          {
            "kind": "choice",
            "pool": "physical",
            "delta": -1,
            "label": "拉桿反彈"
          }
        ],
        "passText": "成功撬出扭蛋好物，力量刻度 +1！",
        "failText": "被拉桿彈到手，肉體 -1（自選速度或力量）！"
      }
    },
    {
      "id": "ev_x04",
      "name": "滿地滾的木頭方塊",
      "icon": "🟥",
      "text": "貨架邊的資源箱突然傾斜，成百上千顆紅藍黃資源方塊嘩啦傾瀉，瞬間把地板變成致命溜冰場。",
      "effect": "速度檢定（3+）：失敗時滑了一跤，肉體 -1（自選速度或力量）。",
      "autoRoll": {
        "stat": "speed",
        "target": 3,
        "onPass": [],
        "onFail": [
          {
            "kind": "choice",
            "pool": "physical",
            "delta": -1,
            "label": "踩方塊滑倒"
          }
        ],
        "passText": "靈巧躲過滿地木頭方塊！",
        "failText": "踩到方塊滑了一跤，肉體 -1（自選速度或力量）！"
      }
    },
    {
      "id": "ev_x05",
      "name": "茶杯裡的齒輪泡泡",
      "icon": "🍵",
      "text": "吧台留著半杯溫熱的伯爵茶，水面不斷冒出排成六角形的蒸汽氣泡，湊近一聞竟有提神香氣。",
      "effect": "小心抿了一口暖茶：精神 +1（自選理智或知識）。",
      "autoEffect": [
        {
          "kind": "choice",
          "pool": "mental",
          "delta": 1,
          "label": "伯爵茶提神"
        }
      ]
    },
    {
      "id": "ev_x06",
      "name": "吵架的塑膠騎士",
      "icon": "♟️",
      "text": "桌面上兩尊發條騎士棋子正在激烈對撞，發出清脆的咔咔聲，完全不理會旁邊倒成一片的城堡牆。",
      "effect": "知識檢定（3+）：成功知識刻度 +1；失敗被噪音吵煩，精神 -1（自選理智或知識）。",
      "autoRoll": {
        "stat": "knowledge",
        "target": 3,
        "onPass": [
          {
            "kind": "track",
            "stat": "knowledge",
            "delta": 1
          }
        ],
        "onFail": [
          {
            "kind": "choice",
            "pool": "mental",
            "delta": -1,
            "label": "咔咔噪音"
          }
        ],
        "passText": "看懂發條騎士戰術，知識刻度 +1！",
        "failText": "被咔咔噪音吵煩，精神 -1（自選理智或知識）！"
      }
    },
    {
      "id": "ev_x07",
      "name": "自動洗牌大風車",
      "icon": "🌀",
      "text": "桌角的小型蒸氣洗牌機忽然暴走，銅製葉片越轉越快，把一整疊牌像櫻花雨一樣噴向天花板。",
      "effect": "慌忙抱頭躲避卡牌雨：肉體 -1（自選速度或力量）、精神 -1（自選理智或知識）。",
      "autoEffect": [
        {
          "kind": "choice",
          "pool": "physical",
          "delta": -1,
          "label": "卡牌雨擦傷"
        },
        {
          "kind": "choice",
          "pool": "mental",
          "delta": -1,
          "label": "驚嚇慌張"
        }
      ]
    },
    {
      "id": "ev_x08",
      "name": "神祕的留聲機攻略",
      "icon": "📻",
      "text": "大喇叭留聲機沙沙轉動，傳出前任店長用超快語速念出的隱藏捷徑，最後還補了一聲得意的竊笑。",
      "effect": "記下實用的店內攻略：精神 +1（自選理智或知識）。",
      "autoEffect": [
        {
          "kind": "choice",
          "pool": "mental",
          "delta": 1,
          "label": "留聲機攻略"
        }
      ]
    },
    {
      "id": "ev_x09",
      "name": "膨脹的桌布氣球",
      "icon": "🎈",
      "text": "鋪在長桌上的格紋桌布突然從底下鼓起大包，像隻吸飽熱氣的巨型河豚，隨時準備彈飛你。",
      "effect": "力量檢定（4+）：成功力量刻度 +1；失敗被彈到牆邊，肉體 -1（自選速度或力量）。",
      "autoRoll": {
        "stat": "might",
        "target": 4,
        "onPass": [
          {
            "kind": "track",
            "stat": "might",
            "delta": 1
          }
        ],
        "onFail": [
          {
            "kind": "choice",
            "pool": "physical",
            "delta": -1,
            "label": "撞到牆邊"
          }
        ],
        "passText": "壓住桌角順利放氣，力量刻度 +1！",
        "failText": "被桌布氣球彈飛，肉體 -1（自選速度或力量）！"
      }
    },
    {
      "id": "ev_x10",
      "name": "過熱的銅製電風扇",
      "icon": "🪭",
      "text": "吊扇葉片越轉越歪，發出像老爺車咳嗽一樣的噗噗聲，吹出來的不是涼風而是烤焦爆米花味。",
      "effect": "悶熱空氣讓你腦袋昏沉：精神 -1（自選理智或知識）。",
      "autoEffect": [
        {
          "kind": "choice",
          "pool": "mental",
          "delta": -1,
          "label": "悶熱昏沉"
        }
      ]
    },
    {
      "id": "ev_x11",
      "name": "偷偷加分的計數器",
      "icon": "🔢",
      "text": "牆上復古翻牌計分器喀噠一響，自己把你的數字往上翻了一格，還閃出可愛的黃銅小火花。",
      "effect": "神秘的鼓勵讓你心情大好：理智刻度 +1。",
      "autoEffect": [
        {
          "kind": "track",
          "stat": "sanity",
          "delta": 1
        }
      ]
    },
    {
      "id": "ev_x12",
      "name": "發條老鼠的搬家日",
      "icon": "🐭",
      "text": "一排戴著迷你護目鏡的發條鐵皮鼠扛著六角版塊排隊經過，領頭那隻還朝你禮貌地揮了揮扳手。",
      "effect": "跟著發條老鼠找到寬敞捷徑：速度刻度 +1。",
      "autoEffect": [
        {
          "kind": "track",
          "stat": "speed",
          "delta": 1
        }
      ]
    },
    {
      "id": "ev_x13",
      "name": "黏稠的松香地板",
      "icon": "🍯",
      "text": "維修桌下打翻了修補木盒用的蒸氣松香，半透明的焦糖色膠漬在微光下看起來很像超好喝的糖漿。",
      "effect": "速度檢定（4+）：失敗時鞋底黏住，肉體 -2（自選分配於速度或力量）。",
      "autoRoll": {
        "stat": "speed",
        "target": 4,
        "onPass": [],
        "onFail": [
          {
            "kind": "choice",
            "pool": "physical",
            "delta": -2,
            "label": "受困松香地板"
          }
        ],
        "passText": "成功跳開黏稠松香！",
        "failText": "鞋底黏在松香地板上，肉體 -2（自選分配於速度或力量）！"
      }
    },
    {
      "id": "ev_x14",
      "name": "會吐槽的貓頭鷹鐘",
      "icon": "🦉",
      "text": "木頭貓頭鷹鐘彈出來瞪了你兩秒，用沙啞的發條聲嘆氣：「又有人走錯房間啦！」然後砰地關門。",
      "effect": "雖然被吐槽但意外覺得好笑：理智刻度 +1。",
      "autoEffect": [
        {
          "kind": "track",
          "stat": "sanity",
          "delta": 1
        }
      ]
    },
    {
      "id": "ev_x15",
      "name": "坍塌的遊戲盒山",
      "icon": "📦",
      "text": "疊到天花板的限量大盒突然發出呻吟，一整排厚重紙箱像骨牌般朝你傾倒，蒸氣燈泡劇烈晃動。",
      "effect": "力量檢定（4+）：成功力量刻度 +1；失敗被遊戲盒掩埋，肉體 -1（自選速度或力量）。",
      "autoRoll": {
        "stat": "might",
        "target": 4,
        "onPass": [
          {
            "kind": "track",
            "stat": "might",
            "delta": 1
          }
        ],
        "onFail": [
          {
            "kind": "choice",
            "pool": "physical",
            "delta": -1,
            "label": "紙箱掩埋"
          }
        ],
        "passText": "穩穩撐住紙箱山，力量刻度 +1！",
        "failText": "被遊戲盒掩埋，肉體 -1（自選速度或力量）！"
      }
    },
    {
      "id": "ev_x16",
      "name": "漏氣的泡棉地墊",
      "icon": "🧽",
      "text": "踩上遊戲區地墊時傳出尷尬的「噗——」聲，連回音都在空蕩的廢棄店面裡盪了好幾圈。",
      "effect": "你臉紅地左右張望：理智刻度 -1。",
      "autoEffect": [
        {
          "kind": "track",
          "stat": "sanity",
          "delta": -1
        }
      ]
    },
    {
      "id": "ev_x17",
      "name": "黃銅放大鏡的微光",
      "icon": "🔎",
      "text": "天花板縫隙漏下一束夕陽，穿過懸掛的黃銅放大鏡，剛好把桌上隱形的鉛筆備註照得一清二楚。",
      "effect": "順利解開上批玩家的暗號：知識刻度 +1。",
      "autoEffect": [
        {
          "kind": "track",
          "stat": "knowledge",
          "delta": 1
        }
      ]
    },
    {
      "id": "ev_x18",
      "name": "暴走的圓規畫線器",
      "icon": "🧭",
      "text": "桌上用來畫地圖的蒸氣圓規突然自己跳起圓舞曲，金屬針尖在木桌上刮出讓人牙酸的尖銳聲。",
      "effect": "理智檢定（3+）：失敗時心神不寧，精神 -1（自選理智或知識）。",
      "autoRoll": {
        "stat": "sanity",
        "target": 3,
        "onPass": [],
        "onFail": [
          {
            "kind": "choice",
            "pool": "mental",
            "delta": -1,
            "label": "刮桌噪音"
          }
        ],
        "passText": "鎮定壓住暴走圓規！",
        "failText": "被金屬刮桌聲弄得心神不寧，精神 -1（自選理智或知識）！"
      }
    },
    {
      "id": "ev_x19",
      "name": "迷你小火車鳴笛",
      "icon": "🚂",
      "text": "沿著貨架高處鋪設的鐵道模型突然響起汽笛，小火車拖著一節裝滿軟糖與齒輪的車廂呼嘯而過。",
      "effect": "趁小火車減速抓了糖果卻忘了看路：力量刻度 +1、知識刻度 -1。",
      "autoEffect": [
        {
          "kind": "track",
          "stat": "might",
          "delta": 1
        },
        {
          "kind": "track",
          "stat": "knowledge",
          "delta": -1
        }
      ]
    },
    {
      "id": "ev_x20",
      "name": "錯位的磁鐵棋盤",
      "icon": "🧲",
      "text": "牆上吸著的折疊鐵製棋盤忽然磁力暴增，你口袋裡的金屬鈕扣與零錢全被扯得劈啪作響。",
      "effect": "費了好大一番勁才拔開自己：力量刻度 -1。",
      "autoEffect": [
        {
          "kind": "track",
          "stat": "might",
          "delta": -1
        }
      ]
    },
    {
      "id": "ev_x21",
      "name": "泛黃的員工週記",
      "icon": "📓",
      "text": "你在收銀機夾層找到半本筆記，上頭詳細畫著哪個角落會冒蒸氣、哪把椅子坐下去會發出怪叫。",
      "effect": "讀完超實用的避雷手冊：知識刻度 +1。",
      "autoEffect": [
        {
          "kind": "track",
          "stat": "knowledge",
          "delta": 1
        }
      ]
    },
    {
      "id": "ev_x22",
      "name": "亂射的軟木塞砲",
      "icon": "🍾",
      "text": "架上的裝飾氣壓瓶突然「波」一聲發射軟木塞，剛好彈過你的帽簷又在三個天花板橫樑間連彈。",
      "effect": "速度檢定（3+）：成功速度刻度 +1；失敗敲中額頭，精神 -1（自選理智或知識）。",
      "autoRoll": {
        "stat": "speed",
        "target": 3,
        "onPass": [
          {
            "kind": "track",
            "stat": "speed",
            "delta": 1
          }
        ],
        "onFail": [
          {
            "kind": "choice",
            "pool": "mental",
            "delta": -1,
            "label": "額頭吃軟木塞"
          }
        ],
        "passText": "帥氣閃過軟木塞砲，速度刻度 +1！",
        "failText": "額頭正中軟木塞，精神 -1（自選理智或知識）！"
      }
    },
    {
      "id": "ev_x23",
      "name": "被遺忘的擴充包",
      "icon": "🎁",
      "text": "桌腳暗袋藏著一包未開封的金屬紀念幣擴充，塑膠封膜上還用螢光筆寫著「留給下一個有緣人」。",
      "effect": "意外的小確幸讓你幹勁十足：精神 +1（自選理智或知識）。",
      "autoEffect": [
        {
          "kind": "choice",
          "pool": "mental",
          "delta": 1,
          "label": "擴充包小確幸"
        }
      ]
    },
    {
      "id": "ev_x24",
      "name": "卡在窗框的飛空艇",
      "icon": "🛸",
      "text": "懸吊在半空的發條飛空艇模型鬆脫垂下，螺旋槳在你頭頂嗡嗡呼嘯，差點替你修剪瀏海。",
      "effect": "你嚇得低頭狂奔了好幾步：速度刻度 +1。",
      "autoEffect": [
        {
          "kind": "track",
          "stat": "speed",
          "delta": 1
        }
      ]
    },
    {
      "id": "ev_x25",
      "name": "半夜試玩的迴音",
      "icon": "🗣️",
      "text": "空無一人的隔壁包廂傳來含糊的「再一回合就好啦！」接著是整齊的骰子敲桌聲，然後瞬間安靜。",
      "effect": "理智檢定（4+）：成功知識刻度 +1；失敗背脊發涼，精神 -1（自選理智或知識）。",
      "autoRoll": {
        "stat": "sanity",
        "target": 4,
        "onPass": [
          {
            "kind": "track",
            "stat": "knowledge",
            "delta": 1
          }
        ],
        "onFail": [
          {
            "kind": "choice",
            "pool": "mental",
            "delta": -1,
            "label": "背脊發涼"
          }
        ],
        "passText": "冷靜分析半夜迴音，知識刻度 +1！",
        "failText": "聽得背脊發涼，精神 -1（自選理智或知識）！"
      }
    },
    {
      "id": "ev_x26",
      "name": "蒸氣熨斗的奇蹟",
      "icon": "♨️",
      "text": "角落舊熨斗不知為何還留著餘溫，噴出暖呼呼的白霧，把你袖口的摺痕和皺掉的心情一起燙平。",
      "effect": "暖霧舒緩緊繃筋骨：肉體 +1（自選速度或力量）。",
      "autoEffect": [
        {
          "kind": "choice",
          "pool": "physical",
          "delta": 1,
          "label": "蒸氣舒緩"
        }
      ]
    },
    {
      "id": "ev_x27",
      "name": "滑溜的彩色蠟筆",
      "icon": "🖍️",
      "text": "兒童區的木盒傾倒，粗短蠟筆滾滿整個門檻，你在門口劈叉停住，勉強像花式溜冰選手一樣轉了半圈。",
      "effect": "腰腿拉得有點痠痛：肉體 -1（自選速度或力量）。",
      "autoEffect": [
        {
          "kind": "choice",
          "pool": "physical",
          "delta": -1,
          "label": "劈叉拉傷"
        }
      ]
    },
    {
      "id": "ev_x28",
      "name": "寫滿塗鴉的白板",
      "icon": "🧑‍🏫",
      "text": "掛牆白板上留著一場沒打完的複雜戰局算式，旁邊還用紅色麥克筆圈出一個超大箭頭寫著「必勝」。",
      "effect": "知識檢定（4+）：成功精神 +2（自選分配）；失敗頭暈眼花，精神 -1（自選分配）。",
      "autoRoll": {
        "stat": "knowledge",
        "target": 4,
        "onPass": [
          {
            "kind": "choice",
            "pool": "mental",
            "delta": 2,
            "label": "頓悟必勝算式"
          }
        ],
        "onFail": [
          {
            "kind": "choice",
            "pool": "mental",
            "delta": -1,
            "label": "頭暈眼花"
          }
        ],
        "passText": "看懂白板必勝算式，精神 +2（自選分配於理智或知識）！",
        "failText": "看到頭暈眼花，精神 -1（自選理智或知識）！"
      }
    },
    {
      "id": "ev_x29",
      "name": "突然亮起的彩燈",
      "icon": "💡",
      "text": "頭頂一整串復古愛迪生燈泡忽然同時啪啦閃亮，把原本陰暗的走道瞬間照成熱鬧的夜市遊樂場。",
      "effect": "恐懼煙消雲散：精神 +1（自選理智或知識）。",
      "autoEffect": [
        {
          "kind": "choice",
          "pool": "mental",
          "delta": 1,
          "label": "彩燈安神"
        }
      ]
    },
    {
      "id": "ev_x30",
      "name": "失衡的黃銅天平",
      "icon": "⚖️",
      "text": "展示櫃裡用來秤重骰子的黃銅天平無風自動，兩端托盤叮噹起伏，最後剛好指向一個古老的符號。",
      "effect": "理智檢定（3+）：失敗時莫名不安，精神 -1、肉體 -1（各於對應池自選）。",
      "autoRoll": {
        "stat": "sanity",
        "target": 3,
        "onPass": [],
        "onFail": [
          {
            "kind": "choice",
            "pool": "mental",
            "delta": -1,
            "label": "天平不安"
          },
          {
            "kind": "choice",
            "pool": "physical",
            "delta": -1,
            "label": "身心疲乏"
          }
        ],
        "passText": "穩住心神無視天平！",
        "failText": "感到莫名不安，精神 -1、肉體 -1（各自選分配）！"
      }
    },
    {
      "id": "ev_x31",
      "name": "噴泉般的汽水罐",
      "icon": "🥤",
      "text": "舊冰箱旁滾出一罐貼著齒輪標籤的薑汁汽水，一拉拉環立刻噴出半公尺高的金色氣泡柱。",
      "effect": "喝了一口薑汁汽水超夠勁：力量刻度 +1。",
      "autoEffect": [
        {
          "kind": "track",
          "stat": "might",
          "delta": 1
        }
      ]
    },
    {
      "id": "ev_x32",
      "name": "生鏽的門栓卡榫",
      "icon": "🔐",
      "text": "一道刻著骰子浮雕的暗門卡得死緊，銅製把手發出咯吱抗議，只要稍微多用點力就能轉開。",
      "effect": "力量檢定（3+）：成功力量刻度 +1；失敗卡到手，肉體 -1（自選速度或力量）。",
      "autoRoll": {
        "stat": "might",
        "target": 3,
        "onPass": [
          {
            "kind": "track",
            "stat": "might",
            "delta": 1
          }
        ],
        "onFail": [
          {
            "kind": "choice",
            "pool": "physical",
            "delta": -1,
            "label": "門把卡手"
          }
        ],
        "passText": "成功推開生鏽暗門，力量刻度 +1！",
        "failText": "門把紋絲不動還卡到手，肉體 -1（自選速度或力量）！"
      }
    },
    {
      "id": "ev_x33",
      "name": "鏡面貼紙的錯覺",
      "icon": "🪞",
      "text": "轉角牆面貼著舊式壓克力鏡，你剛轉彎差點撞上自己，還下意識跟鏡子裡的人說了句「借過」。",
      "effect": "被自己蠢到笑了出來：知識刻度 -1、理智刻度 +1。",
      "autoEffect": [
        {
          "kind": "track",
          "stat": "knowledge",
          "delta": -1
        },
        {
          "kind": "track",
          "stat": "sanity",
          "delta": 1
        }
      ]
    },
    {
      "id": "ev_x34",
      "name": "發條青蛙大逃亡",
      "icon": "🐸",
      "text": "櫃子門一開，七八隻上滿發條的鐵皮青蛙啪嗒啪嗒跳出，沿著走廊排成一列進行跳遠比賽。",
      "effect": "閃避跳蛙練出超快反應：速度刻度 +1。",
      "autoEffect": [
        {
          "kind": "track",
          "stat": "speed",
          "delta": 1
        }
      ]
    },
    {
      "id": "ev_x35",
      "name": "無聲的壓力錶",
      "icon": "⏲️",
      "text": "管線旁的圓形壓力錶指針已經抖到紅區，卻一點聲音也沒有，安靜得讓人忍不住想戳它一下。",
      "effect": "輕敲壓力錶歸零，壓力驟減：力量刻度 +1。",
      "autoEffect": [
        {
          "kind": "track",
          "stat": "might",
          "delta": 1
        }
      ]
    }
  ],
  "item": [
    {
      "id": "itm_steam_cloak",
      "name": "蒸汽迷霧斗篷",
      "icon": "🧥",
      "text": "前任店長用壞掉的掛燙機改裝的風衣，領口會持續噴出微溫的白煙，連自己都看不清錶盤。",
      "effect": "隱藏即時能力數值（蒸汽遮蔽）；持有期間，速度檢定擲骰 +1。",
      "autoEffect": [
        {
          "hideStats": true,
          "label": "蒸汽遮蔽"
        },
        {
          "kind": "diceBonus",
          "stat": "speed",
          "delta": 1,
          "label": "斗篷輕身"
        }
      ]
    },
    {
      "id": "itm_brass_d20",
      "name": "黃銅配重二十面骰",
      "icon": "🎲",
      "text": "重到能壓平捲曲地圖的實心金屬骰，滾過木桌時會留下一條淺淺的軌跡。",
      "effect": "持有期間，知識檢定擲骰 +1（不移動能力刻度）。",
      "autoEffect": [
        {
          "kind": "diceBonus",
          "stat": "knowledge",
          "delta": 1,
          "label": "配重推理"
        }
      ]
    },
    {
      "id": "itm_wrench_tongs",
      "name": "撿卡夾板鉗",
      "icon": "🔧",
      "text": "專為從櫃子底下撈出絕版指示物打造的長柄機械鉗，夾力大到能捏碎餅乾。",
      "effect": "持有期間，力量檢定擲骰 +1（不移動能力刻度）。",
      "autoEffect": [
        {
          "kind": "diceBonus",
          "stat": "might",
          "delta": 1,
          "label": "機械夾力"
        }
      ]
    },
    {
      "id": "itm_espresso_flask",
      "name": "高壓濃縮咖啡壺",
      "icon": "☕",
      "text": "背在腰上的迷你鍋爐咖啡瓶，喝一口心跳直接跟著壓力表一起衝進紅區。",
      "effect": "持有期間，速度檢定擲骰 +1（不移動能力刻度）。",
      "autoEffect": [
        {
          "kind": "diceBonus",
          "stat": "speed",
          "delta": 1,
          "label": "咖啡因衝刺"
        }
      ]
    },
    {
      "id": "itm_duct_tape",
      "name": "蒸汽膠帶捲",
      "icon": "🩹",
      "text": "號稱能補好漏氣銅管、斷裂牌盒與破碎友情的銀色萬能膠帶。",
      "effect": "持有期間，力量與知識檢定擲骰各 +1（不移動能力刻度）。",
      "autoEffect": [
        {
          "kind": "diceBonus",
          "stat": "might",
          "delta": 1,
          "label": "膠帶加固"
        },
        {
          "kind": "diceBonus",
          "stat": "knowledge",
          "delta": 1,
          "label": "修補竅門"
        }
      ]
    },
    {
      "id": "itm_goggles_defog",
      "name": "防霧雙片護目鏡",
      "icon": "🥽",
      "text": "鏡片厚到能當放大鏡看清卡牌右下角的小字，但走路時會覺得地板離自己很遠。",
      "effect": "持有期間，知識檢定擲骰 +1、速度檢定擲骰 -1（不移動能力刻度）。",
      "autoEffect": [
        {
          "kind": "diceBonus",
          "stat": "knowledge",
          "delta": 1,
          "label": "放大檢視"
        },
        {
          "kind": "diceBonus",
          "stat": "speed",
          "delta": -1,
          "label": "腳感失真"
        }
      ]
    },
    {
      "id": "itm_spring_boots",
      "name": "彈簧發條便鞋",
      "icon": "🥾",
      "text": "鞋底鎖著兩顆從老式鬧鐘拆下來的發條，每走一步都會發出「咚！咚！」的回彈聲。",
      "effect": "持有期間，速度檢定擲骰 +1（不移動能力刻度）。",
      "autoEffect": [
        {
          "kind": "diceBonus",
          "stat": "speed",
          "delta": 1,
          "label": "發條彈跳"
        }
      ]
    },
    {
      "id": "itm_card_sleeves_armor",
      "name": "鋼化防刮卡套",
      "icon": "🛡️",
      "text": "不知道誰訂做的超厚金屬邊卡套，掉在地上像在丟小號飛盤。",
      "effect": "保護手牌也保護心情：理智刻度 +1、力量刻度 +1。",
      "autoEffect": [
        {
          "kind": "track",
          "stat": "sanity",
          "delta": 1
        },
        {
          "kind": "track",
          "stat": "might",
          "delta": 1
        }
      ]
    },
    {
      "id": "itm_oily_rag",
      "name": "萬用機油抹布",
      "icon": "🧽",
      "text": "散發淡淡松節油味的黑抹布，擦一下生鏽門把立刻滑順得像新裝上去的。",
      "effect": "持有期間，速度檢定擲骰 +1（不移動能力刻度）。",
      "autoEffect": [
        {
          "kind": "diceBonus",
          "stat": "speed",
          "delta": 1,
          "label": "潤滑提速"
        }
      ]
    },
    {
      "id": "itm_rubber_chicken_horn",
      "name": "氣壓慘叫雞喇叭",
      "icon": "🎺",
      "text": "接在小型儲氣瓶上的黃色橡膠雞，一捏會發出穿透整間店面的高亢哀號。",
      "effect": "可於同房間有人或事件發生時大聲鳴叫一次，由玩家表決是否嚇退對方或單純覺得很吵。"
    },
    {
      "id": "it_x01",
      "name": "銅製摺疊板凳",
      "icon": "🪑",
      "text": "可以一秒甩開的輕量蒸氣小板凳，雖然坐上去會嘎吱叫，但用來擋東西或墊高拿盒子超順手。",
      "effect": "持有期間，力量檢定擲骰 +1（不移動能力刻度）。",
      "autoEffect": [
        {
          "kind": "diceBonus",
          "stat": "might",
          "delta": 1,
          "label": "板凳墊高"
        }
      ]
    },
    {
      "id": "it_x02",
      "name": "自動歸位捲尺",
      "icon": "📏",
      "text": "外殼雕著雲朵花紋的黃銅捲尺，只要按下按鈕就會咻地彈回，順便幫你測量每一步的最佳路徑。",
      "effect": "持有期間，速度檢定擲骰 +1（不移動能力刻度）。",
      "autoEffect": [
        {
          "kind": "diceBonus",
          "stat": "speed",
          "delta": 1,
          "label": "路徑測量"
        }
      ]
    },
    {
      "id": "it_x03",
      "name": "渦輪暖暖包手套",
      "icon": "🧤",
      "text": "內襯塞滿迷你銅管的手套，握起來暖呼呼的，拿重物時手腕還會發出療癒的咕嚕蒸氣聲。",
      "effect": "持有期間，力量檢定擲骰 +1（不移動能力刻度）。",
      "autoEffect": [
        {
          "kind": "diceBonus",
          "stat": "might",
          "delta": 1,
          "label": "暖流增力"
        }
      ]
    },
    {
      "id": "it_x04",
      "name": "夜光版塊筆",
      "icon": "🖊️",
      "text": "筆尾裝著一顆小小電池與發條開關，在暗處寫下的筆記會發出螢光藍光芒，讓你不怕忘記剛走過哪。",
      "effect": "持有期間，知識檢定擲骰 +1（不移動能力刻度）。",
      "autoEffect": [
        {
          "kind": "diceBonus",
          "stat": "knowledge",
          "delta": 1,
          "label": "夜光筆記"
        }
      ]
    },
    {
      "id": "it_x05",
      "name": "減震氣墊鞋墊",
      "icon": "👟",
      "text": "塞進鞋裡像踩在蓬鬆棉花糖上，跑過滿地塑膠棋子也完全不痛，還能多擠出兩格移動力。",
      "effect": "持有期間，速度檢定擲骰 +1（不移動能力刻度）。",
      "autoEffect": [
        {
          "kind": "diceBonus",
          "stat": "speed",
          "delta": 1,
          "label": "氣墊緩衝"
        }
      ]
    },
    {
      "id": "it_x06",
      "name": "鎮靜薄荷噴霧",
      "icon": "🧴",
      "text": "黃銅噴瓶裡裝著冰涼薄荷蒸餾水，遇到奇怪聲音時往空中噴兩下，連幽靈大概都會打個舒服的哈欠。",
      "effect": "持有期間，理智檢定擲骰 +1（不移動能力刻度）。",
      "autoEffect": [
        {
          "kind": "diceBonus",
          "stat": "sanity",
          "delta": 1,
          "label": "薄荷鎮靜"
        }
      ]
    },
    {
      "id": "it_x07",
      "name": "磁力拾骰小車",
      "icon": "🚜",
      "text": "只有手掌大的發條玩具推土機，會自動嚕去把掉到桌底下的金屬骰子全推回你腳邊。",
      "effect": "持有期間，所有檢定擲骰 +1（不移動能力刻度）。",
      "autoEffect": [
        {
          "kind": "diceBonus",
          "stat": "all",
          "delta": 1,
          "label": "拾骰輔助"
        }
      ]
    },
    {
      "id": "it_x08",
      "name": "齒輪耳塞組",
      "icon": "🎧",
      "text": "外型像兩顆小鐘錶的銅製防噪耳塞，戴上去後詭異的低語全都變成了輕柔的八音盒搖籃曲。",
      "effect": "持有期間，理智檢定擲骰 +1（不移動能力刻度）。",
      "autoEffect": [
        {
          "kind": "diceBonus",
          "stat": "sanity",
          "delta": 1,
          "label": "隔音搖籃曲"
        }
      ]
    },
    {
      "id": "it_x09",
      "name": "多功能開盒刀",
      "icon": "🔪",
      "text": "結合拆膜器、起子與撬蓋功能的袖珍工具，拆封新遊戲與撬開卡住的櫃門一樣毫不費力。",
      "effect": "持有期間，力量刻度 +1。",
      "autoEffect": [
        {
          "kind": "track",
          "stat": "might",
          "delta": 1
        }
      ]
    },
    {
      "id": "it_x10",
      "name": "迷你風車涼扇",
      "icon": "🌬️",
      "text": "手搖發條小電扇，吹出來的風帶著淡淡木頭香，讓你即使在密不透風的儲藏室也保持清醒。",
      "effect": "持有期間，知識檢定擲骰 +1（不移動能力刻度）。",
      "autoEffect": [
        {
          "kind": "diceBonus",
          "stat": "knowledge",
          "delta": 1,
          "label": "清醒微風"
        }
      ]
    },
    {
      "id": "it_x11",
      "name": "防撞海綿護肘",
      "icon": "🛡️",
      "text": "裹著皮革與黃銅鉚釘的軟綿護肘，雖然穿起來有點像可愛的甲蟲，但撞到桌角真的完全不會痛。",
      "effect": "受到物理撞擊時可減免 1 點傷害（防撞護肘）。",
      "autoEffect": []
    },
    {
      "id": "it_x12",
      "name": "遮蔽蒸氣噴霧瓶",
      "icon": "🌫️",
      "text": "輕輕一壓就會吐出濃密又無害的棉花白霧，連你自己的數值紀錄都能暫時藏在霧氣裡不讓人偷看。",
      "effect": "隱匿效果：其他玩家暫時看不到你的數值變化。",
      "autoEffect": [
        {
          "hideStats": true,
          "label": "霧氣隱身"
        }
      ]
    }
  ],
  "omen": [
    {
      "id": "omn_anonymous_mask",
      "name": "齒輪匿名假面",
      "icon": "🎭",
      "text": "掛在更衣間門後的黃銅半面具，戴上去後連聲音都會變成隔著鐵管傳來的嗡嗡聲。",
      "effect": "對其他玩家隱藏你的即時能力數值（匿名偽裝）。",
      "autoEffect": [
        {
          "hideStats": true,
          "label": "匿名偽裝"
        }
      ]
    },
    {
      "id": "omn_cracked_hourglass",
      "name": "裂縫蒸氣沙漏",
      "icon": "⌛",
      "text": "玻璃罩裂了一條細縫，每次有人靠近，漏出的白煙就會在半空拼出倒數數字。",
      "effect": "持有期間，知識檢定擲骰 +1（不移動能力刻度）。",
      "autoEffect": [
        {
          "kind": "diceBonus",
          "stat": "knowledge",
          "delta": 1,
          "label": "預見流程"
        }
      ]
    },
    {
      "id": "omn_last_piece",
      "name": "永遠少一片的拼圖",
      "icon": "🧩",
      "text": "盒面標示 1000 片，但裡面的銅製齒輪拼圖永遠湊不到最後一角，摸起來還溫溫的。",
      "effect": "意外看懂幾何結構：精神 +1（自選理智或知識）。",
      "autoEffect": [
        {
          "kind": "choice",
          "pool": "mental",
          "delta": 1,
          "label": "幾何洞察"
        }
      ]
    },
    {
      "id": "omn_self_winding_meeple",
      "name": "自走發條米寶",
      "icon": "♟️",
      "text": "一顆沒有底座卻能自己在桌面散步的木頭小人，每次你轉頭它都離你更近一格。",
      "effect": "忍不住加快腳步逃離視線：速度刻度 +1、理智刻度 -1。",
      "autoEffect": [
        {
          "kind": "track",
          "stat": "speed",
          "delta": 1
        },
        {
          "kind": "track",
          "stat": "sanity",
          "delta": -1
        }
      ]
    },
    {
      "id": "omn_ledger_of_debts",
      "name": "褪色的賒帳名冊",
      "icon": "📒",
      "text": "櫃台抽屜最深處的線裝帳本，最後一頁居然用剛乾的墨水寫著你今天才穿的鞋子顏色。",
      "effect": "讀出店長留下的祕辛，但脊背發涼：知識刻度 +1、理智刻度 -1。",
      "autoEffect": [
        {
          "kind": "track",
          "stat": "knowledge",
          "delta": 1
        },
        {
          "kind": "track",
          "stat": "sanity",
          "delta": -1
        }
      ]
    },
    {
      "id": "omn_brass_bell",
      "name": "自動響鈴的櫃台銅鈴",
      "icon": "🔔",
      "text": "沒人伸手去按，它卻每隔十分鐘「叮——」一聲，彷彿剛有客人推開不存在的大門。",
      "effect": "全身肌肉瞬間緊繃備戰：力量刻度 +1、速度刻度 -1。",
      "autoEffect": [
        {
          "kind": "track",
          "stat": "might",
          "delta": 1
        },
        {
          "kind": "track",
          "stat": "speed",
          "delta": -1
        }
      ]
    },
    {
      "id": "omn_misprint_card",
      "name": "燙金錯印的絕版卡",
      "icon": "✨",
      "text": "整張卡面只印了一個歪掉的齒輪印記和「恭喜你，準備翻桌」，邊緣閃著不合時宜的金光。",
      "effect": "抽到 SSR 的微妙加護：持有期間，所有檢定擲骰 +1（不移動能力刻度）。",
      "autoEffect": [
        {
          "kind": "diceBonus",
          "stat": "all",
          "delta": 1,
          "label": "SSR 幸運加護"
        }
      ]
    },
    {
      "id": "omn_haunted_scorepad",
      "name": "自己填分數的計分板",
      "icon": "📝",
      "text": "一支無人握持的鉛筆正在紙上沙沙作響，把所有人的名字後面都畫上一個歪歪的問號。",
      "effect": "進行作祟檢定；後續作祟展開時可作為核心線索紀錄。"
    },
    {
      "id": "om_x01",
      "name": "停在零的倒數鐘",
      "icon": "⏰",
      "text": "玻璃罩裡的黃銅計時器早已歸零，指針卻仍在「00:00」的位置抖動，彷彿有一場遊戲永遠還沒結束。",
      "effect": "獲得後立即進行「作祟檢定」。持有期間，理智檢定擲骰 -1（不移動能力刻度）。",
      "autoEffect": [
        {
          "kind": "diceBonus",
          "stat": "sanity",
          "delta": -1,
          "label": "歸零焦慮"
        }
      ]
    },
    {
      "id": "om_x02",
      "name": "會眨眼的骰子塔",
      "icon": "🏰",
      "text": "木製骰子塔的窗洞裡閃過兩道微黃燈光，像有隻小動物躲在裡面偷看，還順便把你丟下去的骰子吐出來。",
      "effect": "獲得後立即進行「作祟檢定」。持有期間，知識檢定擲骰 +1（不移動能力刻度）。",
      "autoEffect": [
        {
          "kind": "diceBonus",
          "stat": "knowledge",
          "delta": 1,
          "label": "骰塔窺視"
        }
      ]
    },
    {
      "id": "om_x03",
      "name": "無主人的預約牌",
      "icon": "🪑",
      "text": "桌中央立著一塊雕花銅牌，上面刻著「今晚十二點・全桌包場」，背面還壓著一張蓋滿紅印的收據。",
      "effect": "獲得此預兆後，必須立即進行一次「作祟檢定」。"
    },
    {
      "id": "om_x04",
      "name": "長出齒輪的貓偶",
      "icon": "🐈",
      "text": "櫃台旁的招財貓擺飾少了一隻耳朵，露出的黃銅齒輪卻自己喀噠喀噠轉動，對著大門方向不斷招手。",
      "effect": "獲得後立即進行「作祟檢定」。招財貓引導步伐：肉體 +1（自選速度或力量）。",
      "autoEffect": [
        {
          "kind": "choice",
          "pool": "physical",
          "delta": 1,
          "label": "招手指引"
        }
      ]
    },
    {
      "id": "om_x05",
      "name": "寫著你名字的規則頁",
      "icon": "📜",
      "text": "被撕下來的最後一頁說明書靜靜躺在地上，勝利條件那一欄竟用濕漉漉的墨水寫著你的名字。",
      "effect": "獲得後立即進行「作祟檢定」。精神 -1（自選理智或知識）。",
      "autoEffect": [
        {
          "kind": "choice",
          "pool": "mental",
          "delta": -1,
          "label": "規則侵蝕"
        }
      ]
    }
  ]
};
