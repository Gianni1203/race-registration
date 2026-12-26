---
name: "git-commit"
description: "依本專案 commit message 規範（gitmoji + 英文 type(scope) + 中文標題）建立 git commit。當使用者要求 commit、建立 commit，或說「照規範幫我 commit」時使用。"
---

## Commit Message 格式

```
<emoji> <type>(<scope>): <中文標題>

<選填：中文說明，條列變動原因/影響，僅在非顯而易見時才寫>
```

- `<emoji>`：對照下方 gitmoji 對照表，依變動性質選擇。
- `<type>`：英文，固定字詞，見對照表。
- `<scope>`：選填，標示影響範圍——`backend`、`frontend`，或省略（跨專案 / 根目錄設定變動，例如 `.gitignore`、`CLAUDE.md` 本身）。
- `<中文標題>`：祈使句，簡短（一行內，約 50 字以內），描述做了什麼。

## Gitmoji 對照表

| Emoji | Type     | 使用時機                                                 |
| ----- | -------- | -------------------------------------------------------- |
| ✨    | feat     | 新功能                                                   |
| 🐛    | fix      | 修復 bug                                                 |
| 📝    | docs     | 文件變動（README、ARCHITECTURE、CHANGELOG 等）           |
| ♻️    | refactor | 重構，不影響外部行為                                     |
| 🎨    | style    | 程式碼風格／格式調整，不影響邏輯                         |
| ✅    | test     | 新增或修改測試                                           |
| 🔧    | chore    | 雜項、設定調整（`.gitignore`、`package.json` script 等） |
| ⚡️    | perf     | 效能優化                                                 |
| ⬆️    | deps     | 升級依賴套件                                             |
| ⬇️    | deps     | 降級依賴套件                                             |
| 🔥    | remove   | 刪除程式碼或檔案                                         |
| 🚧    | wip      | 開發中、尚未完成（避免用於 main 分支）                   |
| 🔒️    | security | 安全性修正                                               |
| 🗃️    | db       | 資料庫 schema／migration 變更                            |
| 🚀    | deploy   | 部署設定相關                                             |

## 範例

- `✨ feat(backend): 新增 Discord OAuth 登入`
- `🐛 fix(backend): 修正 JWT cookie 的 sameSite 設定`
- `♻️ refactor(backend): 將 CommonJS 改為 ES Modules 並將 var 改為 const`
- `📝 docs: 更新 ARCHITECTURE.md 認證機制章節`
- `🔧 chore: 將 docs/notes/ 加入 .gitignore`

## 使用規則

- 執行 `git commit` 前,先將擬定的 commit message,以及這次會被加入 commit 的檔案清單(`git status`/`git diff --stat`),完整呈現給使用者確認,待使用者確認無誤後才實際執行 commit,不可跳過此步驟直接送出。
- 一個 commit 只做一件事；變動橫跨多個不相關主題時拆成多個 commit。
- 同一批變動若同時修改程式碼與其對應文件（例如改程式碼風格又同步更新 DEVELOPMENT.md），視為同一個邏輯目的，可算同一個 commit。
- 一律遵循既有 git 操作安全規則：僅在使用者明確要求時才 commit、不使用 `-i`／`--no-verify`、具名 `git add <file>` 而非 `-A`、commit message 用 heredoc 撰寫。
