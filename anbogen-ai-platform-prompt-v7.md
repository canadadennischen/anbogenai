# Anbogen 安邦生技 — AI 人工智慧展示平台
# Claude Code 完整優化版提示詞 v7.0


---

> **v7.0 核心變更（2026-05-21）**
>
> 1. **Hero section 視覺改為與 CTA section 完全一致的淺色主題**：所有頁面的 Hero section 背景從深色 `#0A0E1A` 改為 CTA card 同款漸層 `linear-gradient(135deg, rgba(0,163,255,0.09) 0%, rgba(0,229,195,0.04) 100%)`，並加上頂部藍綠漸層線（`::before`）與 `rgba(0,163,255,0.40)` 邊框，形成全站一致的淺色科技感設計語言。
> 2. **Hero 標題漸層文字更新**：`index.html` 主頁的 Hero 大標題改為深藍→品牌藍漸層 `linear-gradient(135deg, #0D1B2E 0%, #00A3FF 100%)`，適配淺色背景可讀性。
> 3. **Hero Chip 樣式統一**：四頁的 hero-chip 邊框改為 `rgba(0,163,255,0.25)` 藍色、背景改為 `rgba(0,163,255,0.06)`，與 `.section-label` 設計系統一致；並在 rna-3d / kaggle / targets 三頁補上 `.hero-chip`、`.hero-chip-dot`、`.hero-title`、`.hero-sub`、`.hero-ctas` 完整 CSS 定義。
> 4. **Bug 修正**：修正四頁 Hero 背景誤用 Tailwind `rgb(59 130 246 / 0.5)` 殘留色；版權年份 2024 → 2025；移除 index.html 中 `initDataBars()` 重複呼叫；補上 rna-3d / kaggle / targets 三頁缺少的 `og:image` meta tag。

---

> **v6.0 核心變更**（保留記錄）
>
> 1. **全站背景改為淺色主題**：所有頁面背景色從深色 `#0A0E1A` 改為淺灰 `#F6F7F9`（對應安邦官網 #F5F5F5），文字改為深色 `#0D1B2E`，卡片改為白底。
> 2. **Hero 區塊維持深色漸層背景**：各頁 Hero section 以 page-specific `<style>` 定義深色背景，不受全站主題影響。（⚠️ v7 已覆蓋此規格）
> 3. **三個 CTA 按鈕統一樣式**：Hero 三個按鈕全部使用 `btn-primary`（實心藍 `#00A3FF` + 白字）。
> 4. **Navbar Logo 替換為官網真實品牌標誌**：改為與官網一致的 Logo，存放於 `assets/images/logo-anbogen.svg`。

---

## 角色設定

你現在是一位資深前端工程師與 UI/UX 架構師，擅長 biotech AI 技術展示平台與 investor-facing 產品設計。
我們正在為「Anbogen 安邦生技」官方網站開發新的 AI 技術展示頁面，主要受眾為：

- 投資方（Investors）
- 合作夥伴（Partners）
- 學研單位（Academic & Research Institutions）

---

## 一、分析現有官網視覺規範

請先嘗試分析以下網站：

- [Anbogen 官方網站](https://anbogen.com)
- [Anbogen AI 模型介紹頁](https://anbogen.com/tw/news/128678cB3E35)

請整理以下視覺規範：

### 視覺分析項目

1. **背景風格**：顏色、漸層、圖片背景、粒子效果
2. **字型系統**：Font Family、標題字重、內文字重、字級、行高
3. **色彩系統**：Primary / Secondary / Accent / Button Hover / Border / Shadow colors
4. **Header / Footer**：HTML structure、Navbar layout、Dropdown behavior、Sticky behavior、Footer spacing
5. **UI 元件風格**：Buttons、Cards、Hover animations、Glassmorphism、Border glow、Section spacing
6. **RWD 規格**：Breakpoints、Mobile navbar、Tablet layout、Desktop container width

### ⚠️ 視覺規範 Fallback（若無法存取官網）

若因網路限制或 JavaScript 渲染問題無法瀏覽官網，請採用以下 Fallback 設計基準：

| 項目 | 規格 |
|------|------|
| **頁面背景主色** | **`#F6F7F9`（淺灰，對應安邦官網 #F5F5F5）** |
| 主文字色 | `#0D1B2E`（深海軍藍） |
| 次文字色 | `#526070` |
| 科技強調色 | `#00A3FF`（亮藍）|
| 次強調色 | `#00E5C3`（藍綠） |
| 卡片背景 | `rgba(255,255,255,0.97)`（白底 + 輕陰影） |
| 漸層方向 | 135deg，由 `#0D1B2E` → `#0082CC`（用於標題漸層文字）|
| 標題字型 | Inter（Google Fonts），700 weight |
| 數據字型 | Roboto Mono，500 weight |
| 內文字型 | Inter，400 weight |
| 卡片風格 | 白底卡片：`background: rgba(255,255,255,0.97)`，`box-shadow: 0 4px 20px rgba(0,0,0,0.08)` |
| 容器寬度 | Max-width 1280px，padding 24px |
| Navbar | Sticky，初始透明，滾動後白底（`rgba(255,255,255,0.97)`）+ blur |
| **Navbar Logo 圖標** | **Enso 灰色筆刷圓**（`stroke: #C4C4C4`）+ **青藍幾何箭頭**（上淺 `#4EAFC2` / 下深 `#1B6575` + 高光 `#66C4D6`）+ **橙色目標圓**（`stroke/fill: #E87520`）|
| **Navbar Logo 文字** | `安邦生技`（Microsoft JhengHei / PingFang TC, 700, `#2A6B87`）+ `ANBOGEN THERAPEUTICS, INC.`（Inter mono, 400, `#2A6B87`）。透明 navbar 時顯示白色；scrolled 時顯示 `#2A6B87` |
| **Logo 檔案** | `assets/images/logo-anbogen.svg`（viewBox 0 0 340 88，含圖標 + 文字完整版） |
| **Hero 背景** | ⬅ **v7 更新**：所有頁面 Hero section 改為 CTA 同款淺色漸層（詳見第六節） |

---

## 二、已確認公司數據（請使用以下真實資料，勿自行捏造數字）

| 欄位 | 內容 |
|------|------|
| 公司名稱 | Anbogen 安邦生技 |
| CEO | 徐祖安 |
| 核心技術 | RNA 3D Structure Prediction、Protein-RNA Dual Target Analysis |
| Kaggle 競賽 | Stanford 主辦 RNA 結構預測競賽，1,485 支隊伍中獲得**銀牌** |
| CEO 語錄 | 「做的要比說的多」、「壓力測試與實力驗證」 |
| 聯絡信箱 | example@anbogen.com（⚠️ 上線前請替換為真實信箱） |

> **注意**：如有其他具體數據（如競賽年份、管線藥物名稱）暫不確認，請以「[待補充]」標示，不得自行填入。

---

## 三、技術規格

### 允許使用

- HTML5（語意化標籤）
- Tailwind CSS（**Play CDN 版本**，不使用 CLI build，確保零建構依賴）
- Vanilla JavaScript
- 以下輕量動畫庫（**僅限 CDN 引入**，不需 npm）：
  - `particles.js` 或 `tsParticles`（粒子背景）
  - `GSAP`（頁面動畫與 ScrollTrigger）
  - `Three.js`（3D 分子視覺化，選用，若整體效能允許）
  - `AOS.js`（Scroll fade-in，作為 GSAP 的輕量替代）

### 禁止使用

- React、Vue、Angular 等前端框架
- 任何後端框架
- npm / node_modules 依賴（保持純靜態）
- Inline styles（除非動態計算必要）

### 效能目標

- 首屏載入 < 3 秒（3G 網路模擬）
- 圖片資源優先使用 SVG 或 WebP
- 單一動畫資源不超過 500KB
- 避免超過 2MB 總資源

### 瀏覽器支援

- Chrome 90+
- Safari 14+
- Edge 90+
- Firefox 88+

---

## 四、語言策略

> **⚠️ v4.0 核心變更（延續至 v7）：網頁主體內容全面改為繁體中文**
>
> 所有頁面的主要可見文字內容，一律以**繁體中文**為第一優先語言呈現。
> 英文僅保留在專業術語、品牌名稱、國際識別標誌等必要處，並以小字或括號輔助呈現。

| 區域 | 語言規則 |
|------|----------|
| 主標題（H1） | **繁體中文為主**，英文副標題以小字補充 |
| 副標題（H2/H3） | **繁體中文** |
| 說明段落 | **繁體中文**（可保留英文專業術語，如 RNA、Protein、AI） |
| 技術數據卡片 | **繁體中文**標題 + 繁體中文描述（數字與單位維持原格式）|
| CTA 按鈕 | **繁體中文**（如：「探索 RNA 3D 建模」、「查看競賽成就」）|
| Section Label Chip | 繁體中文 / 英文對照（如：`核心技術 / Core Technologies`）|
| Navbar 項目 | 繁體中文為主 |
| Footer | 繁體中文為主，法律聲明中英並列 |
| Breadcrumb | 繁體中文 |
| 品牌名稱 | 保留英文：`Anbogen`、`Kaggle`、`Stanford` 等專有名詞不翻譯 |
| 科學術語 | 保留英文縮寫：RNA、DNA、AI、3D、CEO 等，無需翻譯 |

---

## 五、網站架構

```
/ai-platform/
  index.html          ← AI 平台主頁（Landing）
  rna-3d.html         ← RNA 3D 結構預測
  kaggle.html         ← Kaggle 競賽成就
  targets.html        ← 蛋白質與 RNA 雙靶點
/assets/
  css/
    shared.css        ← 全站共用樣式（色彩、排版、元件）
    animations.css    ← 動畫定義
  js/
    shared.js         ← 共用邏輯（navbar、scroll、init）
    animations.js     ← 頁面動畫邏輯
  images/
    original-logo.png ← 官網原始 Logo（白底，直接使用）
    logo-anbogen.svg  ← SVG 版 Logo
    logo-placeholder.svg
index.html            ← 根目錄重導向至 /ai-platform/
```

所有頁面共用：`shared.css`、`animations.css`、`shared.js`、`animations.js`、Navbar component、Footer component

---

## 六、主頁 `/ai-platform/index.html`

### Hero Section ⬅ v7 更新

- **主標題**：AI 驅動的精準腫瘤學發現平台
- **英文副標**：AI-Powered Oncology Discovery Platform（小字 mono font）
- **中文副標**：整合 RNA 結構生物學、蛋白質靶點分析與機器學習，加速精準腫瘤藥物的開發進程。
- **Hero 背景規格（v7）**：

```css
.hero {
  background: linear-gradient(135deg, rgba(0,163,255,0.09) 0%, rgba(0,229,195,0.04) 100%);
  border-top: 1px solid var(--border-color-hover);   /* rgba(0,163,255,0.40) */
  border-bottom: 1px solid var(--border-color-hover);
}
/* 頂部漸層裝飾線（與 CTA card::before 完全一致） */
.hero::before {
  content: '';
  position: absolute; top: 0; left: 0; right: 0; height: 1px;
  background: linear-gradient(90deg, transparent, var(--color-primary), var(--color-secondary), transparent);
  z-index: 1;
}
```

- **Hero Chip**：`border: 1px solid rgba(0,163,255,0.25)`、`background: rgba(0,163,255,0.06)`
- **Hero 大標題漸層**：深藍 → 品牌藍（淺色背景適用）

```css
.hero-title {
  background: linear-gradient(135deg, #0D1B2E 0%, #00A3FF 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

- **裝飾元素**：Animated biotech particles（canvas 自繪）、Moving gradient glow layer、Molecule orbit animation

### CTA Buttons（三個，v6 統一樣式）

> **⚠️ 所有 CTA 按鈕一律使用 `btn-primary` 樣式**

| 按鈕文字 | 連結 | 樣式 |
|----------|------|------|
| 探索 RNA 3D 建模技術 | `./rna-3d.html` | `btn btn-primary` |
| 查看 Kaggle 競賽成就 | `./kaggle.html` | `btn btn-primary` |
| 探索雙靶點分析平台 | `./targets.html` | `btn btn-primary` |

### Core Technology Cards（三張，可點擊）

| # | 標題 | 連結 |
|---|------|------|
| 1 | RNA 3D 結構預測 | `./rna-3d.html` |
| 2 | Stanford Kaggle 競賽銀牌成就 | `./kaggle.html` |
| 3 | 蛋白質與 RNA 雙靶點分析 | `./targets.html` |

---

## 七、頁面 1：RNA 3D 結構預測 `rna-3d.html`

### Hero ⬅ v7 更新

- **主標**：AI 驅動的 RNA 3D 結構預測（`gradient-text-blue` span 套用在 "RNA 3D 結構預測"）
- **副標**：從 RNA 序列直接預測複雜三級結構，將解析工作從數月縮短至數小時，解鎖過去無法成藥的腫瘤治療靶點。
- **Hero 背景規格**：與第六節主頁完全相同（同一套 CSS 規格，`min-height: 85vh`）
- **Hero CSS 必須包含**：`.hero-chip`、`.hero-chip-dot`、`.hero-title`、`.hero-sub`、`.hero-ctas` 完整定義（page-specific `<style>` 內）

### 內容段落

（與 v6 相同，此處省略）

---

## 八、頁面 2：Kaggle 競賽成就 `kaggle.html`

### Hero ⬅ v7 更新

- **主標**：Stanford Kaggle 競賽 / RNA 結構預測銀牌（`gradient-text-blue` span 套用在 "RNA 結構預測銀牌"）
- **副標**：在全球 1,485 支頂尖隊伍的競爭中脫穎而出，以壓力測試驗證安邦 AI 模型的世界級競爭實力。
- **Hero 背景規格**：與第六節主頁完全相同（`min-height: 85vh`）
- **Hero CSS 必須包含**：`.hero-chip`、`.hero-chip-dot`、`.hero-title`、`.hero-sub`、`.hero-ctas` 完整定義

### 內容段落

（與 v6 相同，此處省略）

---

## 九、頁面 3：蛋白質與 RNA 雙靶點技術 `targets.html`

### Hero ⬅ v7 更新

- **主標**：超越蛋白質 / AI 驅動的（`gradient-text-blue` span 套用在 "蛋白質與 RNA 雙靶點發現"）
- **副標**：安邦平台同時解析蛋白質與 RNA 兩類治療靶點，突破傳統僅聚焦蛋白質的藥物開發框架。
- **Hero 背景規格**：與第六節主頁完全相同（`min-height: 85vh`）
- **Hero CSS 必須包含**：`.hero-chip`、`.hero-chip-dot`、`.hero-title`、`.hero-sub`、`.hero-ctas` 完整定義

### 內容段落

（與 v6 相同，此處省略）

---

## 十、UI / UX 規格

### 所有頁面必須包含

**互動效果**

- Sticky navbar（滾動後加深背景為白底，加 blur）
- Animated underline hover（Navbar 連結）
- Smooth scrolling（`scroll-behavior: smooth`）
- Fade-in on scroll（IntersectionObserver）
- 白底卡片 + 輕陰影（`box-shadow: 0 4px 20px rgba(0,0,0,0.08)`）
- Subtle border glow（hover 時啟動，藍色 glow）
- Loading animation（頁面初始淡入）
- Smooth page transitions（離開頁面時淡出）

**Mobile UX**

- Hamburger menu（展開時全屏遮罩，淺灰背景）
- Touch-friendly button size（最小 44px）

---

## 十一、共用頁面元素

### Header / Navbar

```
[Logo：Anbogen]  [關於我們]  [研究技術]  [AI 人工智慧 ★]  [新聞]  [聯繫我們]
                                         ↓
                                   AI 平台首頁
                                   RNA 3D 結構預測
                                   Kaggle 競賽成就
                                   雙靶點技術
```

- Logo 左對齊，Nav 右對齊
- `AI 人工智慧` Tab 以特殊樣式標示
- 滾動後 Navbar 背景：`rgba(255,255,255,0.97)` + `backdrop-filter: blur(20px)`
- Mobile：Hamburger menu，點擊展開全畫面 Nav（淺灰底）

### Footer

```
Anbogen 安邦生技    |    AI Platform    |    公司資訊

example@anbogen.com   ← ⚠️ 上線前替換為真實信箱

---

僅供投資方及合作方參考 / For Investor and Partner Reference Only

© 2025 Anbogen 安邦生技. All rights reserved.   ← v7：年份更新為 2025
```

### Breadcrumbs（所有子頁面）

```
首頁 › AI 人工智慧平台 › [當前頁面名稱]
```

---

## 十二、SEO 規格

每個頁面需包含完整 meta tags，**包含 og:image**（v7 補強）：

```html
<!-- 基本 SEO -->
<title>[頁面名] | Anbogen AI Platform</title>
<meta name="description" content="[頁面描述，120字以內]">
<meta name="keywords" content="...">
<link rel="canonical" href="https://anbogen.com/ai-platform/[filename]">

<!-- Open Graph（⚠️ 每頁都必須有 og:image） -->
<meta property="og:title" content="[頁面標題]">
<meta property="og:description" content="[頁面描述]">
<meta property="og:type" content="website">
<meta property="og:url" content="https://anbogen.com/ai-platform/[filename]">
<meta property="og:image" content="https://anbogen.com/assets/images/og-[pagename].jpg">

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="[頁面標題]">
<meta name="twitter:description" content="[頁面描述]">

<!-- 多語系 -->
<meta http-equiv="Content-Language" content="zh-TW, en">
```

**og:image 對應表**：

| 頁面 | og:image 路徑 |
|------|--------------|
| index.html | `og-ai-platform.jpg` |
| rna-3d.html | `og-rna-3d.jpg` |
| kaggle.html | `og-kaggle.jpg` |
| targets.html | `og-targets.jpg` |

---

## 十三、JavaScript 初始化規範 ⬅ v7 新增

> **⚠️ 避免重複初始化**：`animations.js` 已在 `DOMContentLoaded` 自動呼叫 `initDataBars()` 和 `initScanLine()`。
> 各頁面的 page-specific `<script>` 中**不得重複呼叫**這兩個函數。

各頁面 page-specific script 只應呼叫以下函數（依需要選用）：

```javascript
document.addEventListener('DOMContentLoaded', function () {
  initParticles('hero-particles');        // 粒子背景
  initMoleculeAnimation('hero-molecule'); // 分子軌道（index.html 專用）
  initCountUp();                          // 數字累加（rna-3d / kaggle 用）
  initPageTransitions();                  // 頁面轉場（opt-in）
});
```

---

## 十四、列印樣式（Investor 展示用）

```css
@media print {
  nav, footer, .cta-section, .loading-screen,
  #hero-particles, .hero-molecule, .hero-dna-bg { display: none !important; }
  body  { color: #000; background: #fff; }
  .card { background: #fff; border: 1px solid #ccc; box-shadow: none; break-inside: avoid; }
  h1, h2, h3 { color: #000; -webkit-text-fill-color: #000; }
  .section-title { -webkit-text-fill-color: #111; }
  .page-break { page-break-after: always; }
}
```

---

## 十五、Code 品質要求

- **Componentized structure**：Navbar、Footer、Cards 抽離為可重用 HTML 片段
- **統一 CSS 管理**：所有 CSS Variables 定義在 `:root` 中
- **避免 inline styles**（除動態計算必要時）
- **完整中英文雙語註解**（每個 section 標明用途）
- **語意化 HTML**：正確使用 `<header>`, `<main>`, `<section>`, `<article>`, `<nav>`, `<footer>`
- **Accessibility**：所有圖片加 `alt`、按鈕加 `aria-label`、色彩對比度符合 WCAG AA、支援鍵盤導覽
- **Production-quality code**：無 console.log、無未使用 CSS

---

## 十六、設計參考風格

| 參考品牌 | 借鑒元素 |
|----------|----------|
| DeepMind | 科學圖形、精準排版、淺色系信任感 |
| NVIDIA Healthcare AI | 技術數據展示、漸層光效 |
| Recursion Pharma | Biotech AI 可信感 |
| Insilico Medicine | 分子視覺化、AI drug pipeline |
| Stanford AI Lab | 學術嚴謹感 |
| NASDAQ Biotech Investor Deck | 數據驅動、信任感 |

### 禁止事項

- ❌ 過度花俏的動畫炫技
- ❌ 卡通插圖風格
- ❌ 廉價 startup landing page 感（避免過多 emoji、彩色 gradient 疊加）
- ❌ 字體大小不一致
- ❌ 超過 3 種主要色彩

---

## 十七、輸出要求

請依序輸出：

1. **完整資料夾結構**（含所有檔案路徑）
2. **`/assets/css/shared.css`**（全站 CSS Variables、基礎樣式，淺色主題 v2.0）
3. **`/assets/css/animations.css`**（所有動畫 keyframes）
4. **`/assets/js/shared.js`**（Navbar、Scroll、Fade-in 邏輯）
5. **`/assets/js/animations.js`**（動畫初始化）
6. **`/ai-platform/index.html`**（主頁）
7. **`/ai-platform/rna-3d.html`**（RNA 頁面）
8. **`/ai-platform/kaggle.html`**（Kaggle 頁面）
9. **`/ai-platform/targets.html`**（雙靶點頁面）
10. **Placeholder 圖片建議**（SVG inline 或 Unsplash 科學圖片建議）
11. **部署說明**（Vercel / Netlify / GitHub Pages 三種方式）

---

## 十八、部署規格

### Vercel（推薦）

```bash
npm i -g vercel
vercel
# Framework Preset: Other | Output Directory: ./ | Build Command: 留空
```

### Netlify

```bash
npm i -g netlify-cli
netlify deploy --dir=. --prod
```

### GitHub Pages

```bash
git init && git add . && git commit -m "Initial commit"
git remote add origin [your-repo-url]
git push origin main
# Repository Settings → Pages → Source 選 main branch
```

---

## 十九、最重要核心原則

> **這不是一般行銷頁面。**
>
> 這是一個「AI 生技公司 Investor-facing 技術展示平台」，請以：
> - **國際 biotech IPO** 等級
> - **AI drug discovery company** 技術深度
> - **NASDAQ biotech investor deck** 視覺可信度
>
> 來設計每一個細節。
>
> 整體必須展現：**科技感、信任感、科學深度、國際感、高級感**。

---

## 二十、版本里程碑

### claude001（2026-05-20）— v6.0 初始建置

| 項目 | 狀態 |
|------|------|
| `ai-platform/index.html` | ✅ 完成（繁體中文、淺色主題、統一按鈕、官網 Logo） |
| `ai-platform/rna-3d.html` | ✅ 完成 |
| `ai-platform/kaggle.html` | ✅ 完成 |
| `ai-platform/targets.html` | ✅ 完成 |
| `assets/css/shared.css` | ✅ 淺色主題 v2.0 |
| `assets/css/animations.css` | ✅ 完成 |
| `assets/js/shared.js` | ✅ 完成 |
| `assets/js/animations.js` | ✅ 完成 |
| `assets/images/original-logo.png` | ✅ 官網原始 Logo |

### claude002（2026-05-21）— v7.0 視覺統一 + Bug 修正

| 修改項目 | 說明 |
|----------|------|
| Hero 背景色 bug 修正 | 四頁 `rgb(59 130 246 / 0.5)` → `#0A0E1A`（臨時修正，後續再改） |
| 版權年份更新 | 四頁 `© 2024` → `© 2025` |
| `initDataBars()` 重複呼叫 | 移除 `index.html` page-specific script 中的重複呼叫 |
| `og:image` 補全 | rna-3d / kaggle / targets 三頁補上 `og:image` meta tag |
| **Hero 視覺改為 CTA 同款** | 四頁 Hero 背景改為 `linear-gradient(135deg, rgba(0,163,255,0.09) 0%, rgba(0,229,195,0.04) 100%)` |
| Hero `::before` 頂部線 | 加上 `linear-gradient(90deg, transparent, #00A3FF, #00E5C3, transparent)` |
| Hero 邊框 | 加上 `border-top/bottom: 1px solid var(--border-color-hover)` |
| Hero Chip 樣式 | 邊框改藍（`rgba(0,163,255,0.25)`）、背景改藍（`rgba(0,163,255,0.06)`） |
| `index.html` Hero 標題漸層 | `#fff→#c8dfff→#9ec8f5`（白，暗色用）改為 `#0D1B2E→#00A3FF`（深藍→品牌藍，淺色背景用） |
| rna-3d / kaggle / targets CSS 補全 | 三頁補上 `.hero-chip`、`.hero-chip-dot`、`.hero-title`、`.hero-sub`、`.hero-ctas` 定義 |

---

> **執行指示**：先做第一個頁面後停止，給我看結果，再等我下一個指令。

*提示詞版本：v7.0 | 優化日期：2026-05-21 | 適用模型：Claude Sonnet / Claude Opus*
