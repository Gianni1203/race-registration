---
name: morning-run-ui
description: 路跑報名平台的前端風格「明亮晨跑」：暖白底、細灰框線、亮橘重點色、號碼布大數字。新增或修改 frontend/ 的頁面、元件、樣式，或要產生活動封面插畫時使用。
---

# 明亮晨跑風格

清晨起跑的感覺：明亮、乾淨、有朝氣。畫面大部分是白底黑字，**亮橘只留給「要按的」和「最重要的數字」**。

## 動手前

1. 先讀 `frontend/src/styles/global.css` 和 `frontend/src/components/ui.jsx`，有現成的 class 或元件就直接用。
2. 顏色、圓角、字型一律用 CSS 變數，不在頁面裡寫死色碼。
3. 這份文件和 `global.css` 不一致時，以 `global.css` 為準，並提醒使用者更新這份文件。
4. 不加 UI 套件、不外連字型。真的需要時先問使用者。

## 想改風格，改這裡

組員要換顏色或圓角時，改下面的值，並同步改 `global.css` 開頭的 `:root`。

```css
:root {
  /* 底色 */
  --bg-0: #fbfbfa;          /* 頁面底色 */
  --bg-1: #ffffff;          /* 卡片、輸入框 */
  --bg-2: #f7f6f3;          /* 表頭、次要區塊 */

  /* 文字與框線 */
  --fg: #111111;
  --fg-soft: #5f5e5b;       /* 說明文字 */
  --border: #eaeaea;
  --border-strong: #d6d5d1;
  --border-input: #8a8984;  /* 輸入框要比卡片明顯 */

  /* 重點色：換主題主要改這一組 */
  --accent: #ff6b35;        /* 主按鈕底色、號碼布外框 */
  --accent-hover: #ff8255;
  --on-accent: #111111;     /* 亮橘上面的字 */
  --accent-text: #b83a0e;   /* 白底上的橘字、連結、焦點框 */
  --accent-tint: #fff0e8;   /* 選取中的淡橘底 */

  /* 狀態色：文字／底色 */
  --ok-fg: #346538;      --ok-bg: #edf3ec;
  --warn-fg: #7f5500;    --warn-bg: #fbf3db;
  --danger-fg: #9f2f2d;  --danger-bg: #fdebec;
  --muted-fg: #5f5e5b;   --muted-bg: #f1f0ec;

  /* 形狀 */
  --radius-sm: 6px;         /* 按鈕、輸入框 */
  --radius: 12px;           /* 卡片、面板 */
  --radius-pill: 999px;     /* 只給狀態標籤 */
  --shadow-card: 0 2px 8px rgba(0, 0, 0, 0.04);

  /* 字型 */
  --font-body: 'SF Pro Display', 'Helvetica Neue', 'PingFang TC', 'Noto Sans TC', 'Microsoft JhengHei', system-ui, sans-serif;
  --font-num: 'JetBrains Mono', 'SF Mono', Menlo, Consolas, monospace;
}
```

換重點色時，`--accent`、`--accent-hover`、`--on-accent`、`--accent-text`、`--accent-tint` 五個要一起換，並確認文字對比至少 4.5:1。

## 用色規則

- 主按鈕是亮橘底、**黑字**。不要放白字，對比不足，看不清楚。
- 白底上的橘色文字用 `--accent-text`，不要用 `--accent`。
- 一個區塊最多一顆主按鈕，其他用外框或安靜樣式。列表裡重複出現的按鈕不用主按鈕。
- 狀態色只用在標籤、提示和掃描結果，不拿來裝飾。
- 狀態一定要有文字，不能只靠顏色分辨。
- 不用漸層、不用霓虹色、不用大面積深色底。

## 字級

| 用途 | 大小 |
|---|---|
| 首頁主標 | `clamp(40px, 5.6vw, 68px)` |
| 頁面標題 h1 | `clamp(26px, 3.2vw, 34px)` |
| 區塊標題 h2 | 21px |
| 小標 h3 | 17px |
| 內文 | 16px，行高 1.6 |
| 表格、按鈕、輸入框 | 15px |
| 標籤、輔助說明 | 13–14px，不再更小 |

金額、時間、訂單編號、參賽號碼加上 `.num`，用等寬數字對齊。

## 版面

- 內容寬度上限 1120px，左右留 24px；付款這類單一任務的頁面縮到 760px。
- 區塊間距 32px，面板內距 24px，表單欄位間距 16px。
- 用框線區分區塊，不用厚重陰影。陰影只給活動卡片滑過時和電子票券。
- 按鈕和輸入框高度至少 44px，方便手機點按。
- 表格放進 `.table-wrap`，窄螢幕在表格內左右捲動，整頁不能橫向捲動。
- 手機寬度以 390px 檢查。

## 現成元件

| 要做什麼 | 用這個 |
|---|---|
| 頁面標題＋說明＋右側按鈕 | `<PageHead title desc>` |
| 參賽號碼、付款倒數 | `<Bib label value sub urgent>` |
| 狀態標籤 | `<Badge tone="ok｜warn｜danger｜muted">` |
| 沒有資料 | `<EmptyState title>` |
| 返回連結 | `<BackLink to>` |
| 活動封面、主視覺 | `<Cover name>` |
| 白底區塊 | `.panel` |
| 左內容、右側欄 | `.split` 內放 `.main`、`.side` |
| 名稱與數值對照 | `<dl class="kv">` |
| 表單欄位 | `.field`，多欄用 `.grid-fields` |
| 單選卡片 | `.choice` |
| 按鈕 | `.btn` 加 `.btn-primary`、`.btn-outline`、`.btn-quiet`、`.btn-danger` |
| 頁面內提示 | `.notice` 加 `.ok`、`.warn`、`.danger` |
| 分頁籤、步驟、分頁 | `.tabs`、`.steps`、`.pager` |

**號碼布 `<Bib>` 是這個網站的記憶點**，只給參賽號碼和付款倒數，一頁最多一個。用太多就不特別了。

## 頁面寫法範例

```jsx
<div className="page">
  <PageHead title="我的活動" desc="草稿可以同時有好幾份，準備好再發布。">
    <Link className="btn btn-primary" to="/organizer/events/new">建立活動草稿</Link>
  </PageHead>

  <section className="panel stack">
    <h2>活動資訊</h2>
    <dl className="kv">
      <dt>報名截止</dt>
      <dd className="num">2027/01/31 23:59</dd>
    </dl>
  </section>
</div>
```

## 動態

- 進頁時整塊淡入一次（0.5 秒），清單不要逐列延遲。
- 按鈕按下縮到 0.98，滑過只換底色。
- 使用者設定減少動態時，全部關閉。`global.css` 已處理，新增動畫時不要繞過。

## 文字

- 用繁體中文、短句、一般人看得懂的詞。
- 按鈕寫出會發生什麼事：「前往付款」「儲存草稿」，不寫「確定」「送出」。
- 錯誤訊息說明原因和怎麼處理：「手機號碼格式不正確，例如 0912-345-678」。
- 後端有回傳 `message` 時直接顯示，不自己改寫。

## 活動封面插畫

扁平向量插畫，16:9，不要照片感、不要漸層和質感紋理。

- 場景：清晨的當地地標、道路、跑者側面，跑者別著白色號碼布。
- 配色：天空用淡杏 `#fdeedd` 或淡藍，太陽 `#ffb27a`，遠景建築灰藍 `#cfe0e6`，草地 `#cfe0c3`，重點用亮橘 `#ff6b35`，搭配少量藍綠和黃。
- 除了起跑拱門的 START，圖上不放文字、商標或真實人物。
- 主視覺放在畫面右半邊，重要內容避開邊緣。

提示詞範本，把【】換掉：

```
Flat vector illustration, 16:9. Early morning city marathon in 【城市】, with 【地標】 in the background. Three to five runners in side view wearing colorful shirts with blank white race bibs. Pale peach or light blue sky, soft orange sun, muted grey-blue skyline, light green grass, bright orange (#FF6B35) as the main accent with small touches of teal and yellow. Clean simple shapes, solid colors, no gradients, no texture, no text, no logos.
```

圖片壓成 webp、每張 300 KB 內，放進 `frontend/src/assets/images/`，檔名跟 `<Cover name>` 相同就會自動套用。

## 完成前檢查

- [ ] 沒有寫死的色碼，也沒有新增用途重複的 class
- [ ] 每個區塊最多一顆亮橘按鈕，按鈕上是黑字
- [ ] 390px 寬沒有橫向捲動，按鈕高度至少 44px
- [ ] 用鍵盤 Tab 走一遍，看得到焦點框
- [ ] 載入中、沒有資料、錯誤三種狀態都有畫面
- [ ] `npm run build` 通過
