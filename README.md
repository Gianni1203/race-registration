# 路跑報名平台

熱門路跑／馬拉松賽事報名平台，課程小組專題。需求與 API 規格以 Notion〈附錄：開發規格文件〉為準。

## 目錄

| 位置 | 內容 |
| --- | --- |
| `frontend/` | 前端（技術待定） |
| `backend/` | 後端（技術待定） |
| `docs/decisions.md` | 決定紀錄 |
| `CLAUDE.md` | 協作規則與給 AI 的專案說明 |

## 分支

- `main`：正式站，只從 `dev` 合併。
- `dev`：開發整合；功能分支從這裡開，PR 目標也是這裡。

## 開發流程

1. `git fetch origin` → `git switch -c <分支名稱> origin/dev --no-track`
2. 開發、commit（格式見 `CLAUDE.md`）
3. 第一次 push：`git push -u origin <分支名稱>`
4. 開 PR 到 `dev`，照範本填寫，指定審查者
5. 審查通過、CI 通過後合併

## 專案資料

| 名稱 | 連結 |
| --- | --- |
| 前端專案／後端專案 | 本 repo（`frontend/`、`backend/`） |
| 前台首頁 | 待部署 |
| 後台首頁 | 待部署 |
| 後端部署網址 | 待部署（提供 `/api/health`） |
| API 測試文件 | 待部署（Swagger／Postman） |
