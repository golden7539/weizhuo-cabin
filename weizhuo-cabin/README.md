# 圍桌小屋（連線版骨架 v0.1）

以「廢棄桌遊店」為背景、支援 **2～6 人即時連線** 的微搞笑山中小屋風格桌遊骨架。  
架構採用 **Node.js + Express + Socket.io**，由伺服器統一保管牌堆與作祟秘密手冊，確保叛徒與生存者只能看到自己陣營的資訊。

## 專案結構

```text
weizhuo-cabin/
├── server.js          # 雲端裁判伺服器（開房、移動、抽牌、作祟、隱藏資訊分發、NPC 控制）
├── package.json       # Node.js 套件設定
├── render.yaml        # Render 一鍵部署設定
├── data/              # ★ 你只需要改這裡的資料檔就能自訂內容！
│   ├── characters.js  # 6 位主要角色（填入朋友暱稱、特色與數值）
│   ├── npcs.js        # 次要人物 / NPC 定義（每套劇本可呼叫自己的 NPC）
│   ├── rooms.js       # 廢棄桌遊店 3 層樓房間板塊
│   ├── cards.js       # 事件 / 道具 / 預兆牌庫
│   └── haunts.js      # 6 套對應主要角色的專屬作祟劇本（含叛徒與生存者秘密手冊）
└── public/            # 前端畫面（手機與電腦都能開）
    ├── index.html
    ├── style.css
    └── client.js
```

## 本機測試方式（選用）

如果你電腦有安裝 [Node.js 18+](https://nodejs.org/)：

```bash
npm install
npm start
```

打開瀏覽器前往 `http://localhost:3000`。你可以開 2～6 個無痕視窗模擬多個朋友同時進房測試。

## 上線給朋友玩（GitHub + Render 免費部署）

1. 到 [GitHub](https://github.com/) 建立一個新的 Repository（例如 `weizhuo-cabin`），把這個資料夾裡的所有檔案上傳上去。
2. 到 [Render](https://render.com/) 用 GitHub 帳號登入。
3. 點 **New +** → **Web Service** → 選擇剛剛上傳的 `weizhuo-cabin`。
4. 確認設定：
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: `Free`
5. 按 **Create Web Service**，等它部署完成後會給你一個網址（例如 `https://weizhuo-cabin.onrender.com`）。
6. 把網址丟給朋友，一個人按「建立房間」取得 5 碼房號，其他人輸入房號即可開玩！

> 小提醒：Render 免費方案沒人使用約 15 分鐘後會休眠，第一個人點開網址可能要多等約 30～50 秒喚醒，之後連線就很順了。

## 怎麼把 6 位朋友和劇本填進去？

只要用記事本或 VS Code 打開 `data/` 底下的檔案修改文字即可，不用動 `server.js`：

1. **`data/characters.js`**：修改 6 位主角的 `name`（暱稱）、`roleTag`（招牌標籤）、`catchphrase`（口頭禪）、`bio`（簡介）、`stats`（四項屬性軌）。
2. **`data/npcs.js`**：新增或修改次要人物（NPC），設定 `owner` 為 `'traitor'`（叛徒操控）或 `'system'`（中立／系統事件）。
3. **`data/haunts.js`**：對應 6 位主角的 6 套劇本。改寫 `title`、`triggerText`、`secondaryNpcs`（要召喚哪些 NPC 與出生樓層）、`traitorGuide`（叛徒秘密手冊）、`survivorGuide`（生存者秘密手冊）。
4. **`data/rooms.js` & `data/cards.js`**：增減房間板塊或惡搞卡牌。

## 目前骨架已內建的功能

- 建立房間（5 碼房號）、加入房間、斷線重連（`localStorage` 保留身分）
- 6 位主要角色不重複選角（支援 2～6 人開局，方便先測試）
- 3 層樓探索地圖（二樓包廂區 / 一樓營業區 / 地下室倉儲區）與動態翻牌探索
- 經典四項屬性調整（速度 / 力量 / 理智 / 知識）
- 桌遊骰系統（0 / 1 / 2 點特殊骰，支援 1～8 顆檢定）
- 事件 / 道具 / 預兆抽牌與預兆作祟檢定（也內建「測試：手動觸發作祟」按鈕）
- **伺服器級隱藏資訊**：叛徒與生存者只能收到各自陣營的秘密手冊
- **次要人物（NPC）系統**：作祟觸發後自動召喚該劇本的 NPC 到地圖上，支援移動、調整狀態與發送台詞氣泡
- 房間內即時聊天與動態行動紀錄
