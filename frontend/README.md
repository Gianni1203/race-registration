# 前端

React 18 + Vite 5 + React Router 6，樣式只用一份 CSS（`src/styles/global.css`），沒有其他 UI 套件。

目前用 `src/data/mock.js` 的示意資料跑畫面，還沒有串接後端 API。

## 常用指令

```bash
cd frontend
npm install
npm run dev      # 開發模式，預設 http://localhost:5173
npm run build    # 打包到 dist/
npm run preview  # 預覽打包結果
```

## 部署到 GitHub Pages

```bash
npm run deploy   # 打包並推到 gh-pages 分支
```

- 網址：https://gianni1203.github.io/race-registration/
- 第一次部署後，到 GitHub 的 Settings → Pages，Source 選「Deploy from a branch」，分支選 `gh-pages`、資料夾選 `/ (root)`。
- `gh-pages` 分支由指令自動產生，不要手動修改，也不要合併到其他分支。
- 網址是公開的，示意資料不要放真實個資。

## 頁面與網站地圖對照

路由寫在 `src/App.jsx`，每一頁的檔案開頭都有註明對應的使用者故事。

| 編號 | 頁面 | 路徑 | 檔案 |
| --- | --- | --- | --- |
| W01 | 首頁／活動列表 | `/` | `pages/EventList.jsx` |
| W02 | 活動詳情 | `/events/:eventId` | `pages/EventDetail.jsx` |
| W03 | 登入、註冊／忘記密碼、信箱驗證 | `/login` | `pages/Login.jsx` |
| W04 | 報名表單 | `/events/:eventId/register` | `pages/Register.jsx` |
| W05 | 付款頁 | `/orders/:orderId/pay` | `pages/Payment.jsx` |
| W06 | 付款結果頁 | `/orders/:orderId/result` | `pages/PaymentResult.jsx` |
| W07 | 個人資料與主辦單位資料 | `/member/profile` | `pages/member/Profile.jsx` |
| W08 | 我的報名紀錄 | `/member/registrations` | `pages/member/MyRegistrations.jsx` |
| W09 | 訂單詳情與取消退款 | `/member/orders/:orderId` | `pages/member/OrderDetail.jsx` |
| W10 | 我的電子票券 | `/member/tickets/:ticketId` | `pages/member/MyTicket.jsx` |
| W11 | 我的活動列表 | `/organizer/events` | `pages/organizer/OrganizerEvents.jsx` |
| W12 | 活動與組別編輯 | `/organizer/events/new`、`/organizer/events/:eventId/edit` | `pages/organizer/EventEditor.jsx` |
| W13 | 參賽名單 | `/organizer/events/:eventId/participants` | `pages/organizer/Participants.jsx` |
| W14 | 現場報到 | `/organizer/events/:eventId/checkin` | `pages/organizer/CheckIn.jsx` |
| W15 | 會員管理 | `/admin/members` | `pages/admin/Members.jsx` |
| W16 | 活動管理 | `/admin/events` | `pages/admin/AdminEvents.jsx` |
| W17 | 訂單與金流對帳 | `/admin/orders` | `pages/admin/Reconciliation.jsx` |

## 示範操作

- 登入頁可以選「示範用：登入身分」（報名者／主辦方／平台管理員），串接後端後要拿掉。
- 登入狀態和示意資料都存在記憶體，重新整理頁面會回到初始狀態。
- 報名流程：首頁 →「2027 高雄港灣城市路跑」→ 報名這組 → 填資料 → 確認送出 → 付款頁（10 分鐘倒數）→ 付款結果 → 電子票券。
- 現場報到：主辦方身分 → 我的活動 → 現場報到，輸入 `H0001`、`H0128`（未報到）或 `T0015`（已報到過）示範各種結果。

## 更換圖片

圖片放進 `src/assets/images/`，檔名對了就會自動套用，webp、jpg、png 都可以。沒有圖時會顯示程式畫的夜間道路。

| 檔名 | 用在哪裡 | 比例 |
| --- | --- | --- |
| `hero` | 首頁主視覺 | 16:9，寬 2000px 左右 |
| `taoyuan`、`taichung`、`kaohsiung`、`hualien`、`taipei` | 活動封面 | 16:9，寬 1200px 左右 |

原圖通常有好幾 MB，放進來之前先壓縮成 webp，每張控制在 300 KB 內。

## 串接後端時要換掉的地方

- `src/data/mock.js`：改成呼叫 API。
- `src/context/AuthContext.jsx`：改成 M01 的登入 API，身分由帳號權限決定。
- `src/components/QrCode.jsx`：改成顯示後端核發的動態票券代碼。
- `src/pages/Payment.jsx`：改成導到藍新金流，付款結果以後端收到的 Webhook 為準。
- 錯誤訊息照協作規則，直接顯示後端回傳的 `message`。
