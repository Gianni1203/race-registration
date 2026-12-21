# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 專案概要

路跑報名平台：小組課程專題，熱門路跑／馬拉松賽事的報名與售票系統。需求、模組（M01～M10）與 API 規格以 Notion〈附錄：開發規格文件〉為準。

- `frontend/`：前端，技術待定。
- `backend/`：後端，技術待定。
- `docs/decisions.md`：決定紀錄。

文件、程式註解、API 說明與錯誤訊息都用繁體中文。技術選定後，在這裡補上常用指令與架構重點。

## 協作規則

- 從 `dev` 開功能分支，PR 目標是 `dev`；`main` 只從 `dev` 合併。
- Commit 格式：`<gitmoji> <type>: <中文標題>`，例如 `✨ feat: M05 早鳥價計算`、`📝 docs: 新增決定 D-B-001`。
- Commit 訊息、PR 標題與 PR 說明都以繁體中文為主；gitmoji、type 與程式名稱（端點、檔名、套件名）維持原文。
- PR 標題結尾標上組員代號，例如 `(B)`。審查分工待定，定案後寫進 `docs/decisions.md`。
- 一個 PR 只改 `frontend/` 或 `backend/` 其中一個（根目錄的 `docs/`、`.github/`、`CLAUDE.md` 不算）。改 API 時後端 PR 先合併，前端再開 PR 跟上；欄位不要直接改名或刪除，先加新欄位，前端改完再刪舊的。
- 合併 `dev` 用 merge，不 rebase、不 force push。
- 錯誤訊息直接顯示後端回傳的 `message`。
- 重要決定寫進 `docs/decisions.md`，編號用 `D-{組員代號}-{三位數}`（例如 `D-B-001`）；只加在自己那一區，不要動別區。
