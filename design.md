# 蝦皮購物 (Shopee Taiwan) 首頁設計分析與規格文件

本文件根據 [蝦皮購物首頁](https://shopee.tw/) 的視覺呈現、互動行為與結構佈局，整理出詳細的網頁設計規格。本規格書旨在為開發團隊提供還原或參考該網站設計時的完整指引。

---

## 1. 品牌視覺與設計系統 (Design System)

蝦皮購物採用高對比、高彩度的電商風格，強調促銷感與活力，並以標誌性的「蝦皮橘」作為主要品牌色。

### 1.1 色彩規範 (Color Palette)

| 用途 | 顏色名稱 | 顏色代碼 (HEX/HSL) | 視覺範例 | 說明 |
| :--- | :--- | :--- | :--- | :--- |
| **品牌主色** | Shopee Orange | `#EE4D2D` / `hsl(10, 85%, 55%)` | <span style="background-color:#EE4D2D; display:inline-block; width:15px; height:15px; border-radius:2px; vertical-align:middle;"></span> | 用於 Logo、主按鈕、促銷價格、焦點選單與懸停狀態。 |
| **促銷亮色** | Promo Coral | `#FF5722` / `hsl(14, 100%, 57%)` | <span style="background-color:#FF5722; display:inline-block; width:15px; height:15px; border-radius:2px; vertical-align:middle;"></span> | 限時特賣、折扣標籤、高強度引導按鈕。 |
| **背景主色** | Light Gray | `#F5F5F5` / `hsl(0, 0%, 96%)` | <span style="background-color:#F5F5F5; display:inline-block; width:15px; height:15px; border-radius:2px; vertical-align:middle; border:1px solid #ddd;"></span> | 整體頁面底色，用以襯托白色區塊卡片。 |
| **背景輔色** | Snow White | `#FFFFFF` / `hsl(0, 0%, 100%)` | <span style="background-color:#FFFFFF; display:inline-block; width:15px; height:15px; border-radius:2px; vertical-align:middle; border:1px solid #ddd;"></span> | 用於內容卡片背景、導覽列背景，提供乾淨的閱讀體驗。 |
| **文字主色** | Dark Coal | `#222222` / `hsl(0, 0%, 13%)` | <span style="background-color:#222222; display:inline-block; width:15px; height:15px; border-radius:2px; vertical-align:middle;"></span> | 主要標題、商品名稱、重要段落。 |
| **文字輔色** | Muted Gray | `#757575` / `hsl(0, 0%, 46%)` | <span style="background-color:#757575; display:inline-block; width:15px; height:15px; border-radius:2px; vertical-align:middle;"></span> | 副標題、已售出數量、未選中狀態、輔助說明文字。 |
| **邊框顏色** | Border Light | `#E8E8E8` / `hsl(0, 0%, 91%)` | <span style="background-color:#E8E8E8; display:inline-block; width:15px; height:15px; border-radius:2px; vertical-align:middle; border:1px solid #ddd;"></span> | 網格分割線、卡片邊框。 |
| **商城配色** | Shopee Mall Red | `#D0011B` / `hsl(352, 99%, 41%)` | <span style="background-color:#D0011B; display:inline-block; width:15px; height:15px; border-radius:2px; vertical-align:middle;"></span> | 商城專用紅色，象徵官方、正品與高品質保證。 |

### 1.2 字體與排版 (Typography)

* **主要字型群組 (Font Family):**
  `Helvetica Neue`, `Helvetica`, `Arial`, `文泉驛正黑`, `WenQuanYi Zen Hei`, `儷黑 Pro`, `LiHei Pro`, `微軟正黑體`, `Microsoft JhengHei`, `sans-serif`
* **字重 (Font Weights):**
  * 常規: `400` (內文、商品名稱、一般標籤)
  * 中粗: `500` (價格、導覽列選項、小標題)
  * 粗體: `700` (區塊大標題、重大促銷標題)
* **常用尺寸規格 (Font Sizes):**
  * `12px` (細部標籤、已售出數、副導覽、麵包屑)
  * `14px` (正文、商品標題、一般按鈕、選單項目)
  * `16px` (商品卡片價格、中型標題)
  * `18px` - `20px` (區塊主標題，如「限時特賣」、「每日新發現」)

### 1.3 佈局與間距 (Layout & Grid)

* **最大容器寬度 (Container Max-Width):** `1200px` (在桌上型電腦螢幕上水平居中)。
* **網格系統 (Grid):**
  * 服務快捷入口：10 欄 (1 Row 或 2 Rows 輪播)
  * 限時特賣：6 欄 (橫向跑馬燈或網格)
  * 商品分類：10 欄 × 2 列 (共 20 格)
  * 每日新發現：6 欄無限捲動網格。
* **常用間距 (Spacing System):**
  * 區塊外邊距 (`margin-bottom`): `20px` 至 `30px`，保持區塊呼吸感。
  * 卡片內邊距 (`padding`): `10px` 至 `15px`。

---

## 2. 網頁結構與架構圖 (Information Architecture)

蝦皮首頁的排版結構採用非常標準的「頂部固定導覽 + 垂直卡片流」佈局。

```mermaid
graph TD
    A[Shopee 首頁] --> B[1. Header 固定頂部導覽列]
    A --> C[2. Main Banner 輪播區與活動版位]
    A --> D[3. Quick Links 快捷入口服務區]
    A --> E[4. Flash Sale 限時特賣區]
    A --> F[5. Shopee Mall 蝦皮商城推薦]
    A --> G[6. Categories 商品分類區]
    A --> H[7. Daily Discover 每日新發現 - 商品瀑布流]
    A --> I[8. Footer 頁腳多級資訊區]

    B --> B1[副導覽列: 賣家中心/下載/社群/通知/登入]
    B --> B2[主導覽列: Logo/搜尋框/購物車]
    
    C --> C1[左側: 主視覺輪播圖 Carousel]
    C --> C2[右側: 上下雙層促銷廣告看板]
    
    E --> E1[倒計時計時器 Countdown]
    E --> E2[6欄式熱銷商品橫向滑動]
    
    H --> H1[分類標籤頁籤 Tab Bar]
    H --> H2[無限捲動 6欄商品卡片網格]
```

---

## 3. 主要區塊詳細設計規格

### 3.1 Header (頂部導覽列)

Header 固定在瀏覽器最上方 (`position: sticky; top: 0; z-index: 100`)，以確保使用者在任何時候皆可進行搜尋與進入購物車。

#### 3.1.1 頂部小導覽列 (Topbar)
* **背景色:** `#EE4D2D` (與主導覽一體化或略深，PC版一般為單一橘色背景)。
* **文字顏色:** 白色，淡入淡出懸停效果 (`opacity: 0.9` -> `1`)。
* **左側功能:**
  * 賣家中心 (Seller Centre)
  * 開始賣商品 (Sell on Shopee)
  * 下載 (Download App)
  * 關注我們 (Follow Us) + 社群圖示 (Facebook, Instagram, Line)
* **右側功能:**
  * 通知總覽 (Notifications) - 帶懸停下拉面板，顯示最新交易與促銷通知。
  * 幫助中心 (Help Centre)
  * 語言切換 (繁體中文/English)
  * 使用者登入/註冊 按鈕，登入後顯示頭像與使用者名稱下拉選單。

#### 3.1.2 主導覽列 (Navbar Main)
* **高度:** 約 `85px`。
* **佈局:** Flexbox (`justify-content: space-between; align-items: center;`)。
* **左側 Logo:** 蝦皮白橘色向量圖標。
* **中間搜尋框 (Search Bar):**
  * 寬度彈性，底色白色，圓角 `2px`。
  * 內部包含：搜尋輸入框、熱門關鍵字佔位符 (Placeholder)、右側的橘色正方形搜尋按鈕（內嵌白色放大鏡圖示）。
  * 搜尋框下方有約 6-8 個熱門搜尋詞標籤 (微縮文字，如：寬褲、手機殼、保溫杯)。
* **右側購物車 (Shopping Cart):**
  * 獨立購物車圖示 (Cart Icon)，帶有橘紅色圓形數量標籤 (Badge)。
  * 懸停時向下展開「最近加入的商品」小面板，限制顯示最多 5 筆，下方有「查看我的購物車」按鈕。

---

### 3.2 Main Banner & Promos (大輪播與活動版位)

這是一個高點擊率的流量分流區塊。

* **佈局結構:** 左側 2/3 寬度為動態輪播圖 (Carousel)，右側 1/3 寬度為上下排列的 2 張靜態促銷 Banner。
* **互動特效:**
  * 左側輪播圖具備自動播放功能 (間隔 5 秒)。
  * 左右兩側設有半透明圓角箭頭按鈕，滑鼠懸停時顯現，點擊可手動切換。
  * 輪播圖下方有一排圓點指示器 (Active 圓點變寬或變為橘色)。
  * 當滑鼠懸停 (hover) 於整個區塊時，圖片會有些微的放大或光澤掠過效果。

---

### 3.3 Quick Links (快捷入口 / 服務類別區)

* **設計樣式:** 圓形 icon (約 `45px * 45px`)，下方配有 `12px` 的簡短文字。
* **排列方式:** 10 欄均分，單行或雙行排列，無邊框，置於白色卡片背景中，四角微圓角 (`border-radius: 4px`)。
* **經典服務包含:** 「蝦皮免運」、「蝦幣回饋」、「蝦皮超市」、「蝦皮直送」、「各大品牌折價券」、「蝦皮直播」等。
* **懸停互動:** 滑鼠懸停時文字變為品牌橘色，Icon 向上微調 `2px` (CSS: `transform: translateY(-2px)`)。

---

### 3.4 Flash Sale (限時特賣)

為首頁最具張力的倒數促銷區。

* **標題列設計:**
  * 左側為「限時特賣」火焰或閃電視覺 Logo。
  * 中間為**倒計時器 (Countdown Timer)**：時、分、秒分別裝在黑色或深灰色圓角小盒子內，中間以 `:` 相隔，數字每秒動態更新。
  * 右側為「看全部 >」連結，點擊跳轉至限時特賣主頁面。
* **商品列表:**
  * 6 欄橫向排列，支援左右滑動。
  * 每個商品卡片包含：
    1. 商品圖片 (1:1 比例) 加上右上角黃色折扣標籤 (如 `50% 折`)。
    2. 商品底部的**銷售進度條 (Progress Bar)**：以火紅色/橘色背景條表示「已搶購百分比」，上方疊加文字「已售出 XX 件」或「即將完售」。
    3. 特賣價格：醒目的紅橘色大字，帶有錢字號 `$`。

---

### 3.5 Shopee Mall (蝦皮商城)

專門推薦品牌旗艦店與正品商品的區塊。

* **特色標誌:** 紅底白字的「Mall」標籤。
* **信任背書欄 (Trust Badges):** 標題旁列出「100% 正品保證」、「15天鑑賞期」、「退貨無負擔」等小字附帶綠色打勾圖示。
* **左側大看板:** 放置當期主打品牌的促銷視覺大圖。
* **右側品牌 Logo 網格:**
  * 顯示多個合作品牌的商標 (如 L'Oreal, Nike, Apple 等)。
  * 懸停時，該品牌 Logo 會稍微變亮或顯示品牌名稱，引導點擊進入品牌旗艦店。

---

### 3.6 Categories (商品分類)

* **設計樣式:** 緊湊的雙行網格結構，通常為 10 欄 × 2 列。
* **卡片內容:** 小比例商品插圖/照片（去背），下方為分類名稱 (例如「女生衣著」、「家電影音」)。
* **邊框處理:** 每格之間有細微的灰線分割 (`border: 0.5px solid #F1F1F1`)，無外邊框，整體呈現一體化面板。
* **懸停效果:** 卡片背景轉為極淡的灰色，並產生極微弱的陰影，提示可點擊。

---

### 3.7 Daily Discover (每日新發現 - 瀑布流)

首頁的核心商品流，採用千人千面的推薦演算法，並提供流暢的無限滾動。

* **頁籤切換 (Tabs):**
  * 置頂的橫向標籤列 (如：「每日新發現」、「熱銷商品」、「免運專區」)。
  * 當滾動超過此區塊時，此標籤列會固定在 Header 下方 (`position: sticky; top: 120px;`)。
* **商品卡片 (Product Card) 細節規格:**

```
+-----------------------------------+
| [Tag: Mall]        [Discount Tag] |
|                                   |
|            Product Image          |
|               (1:1)               |
|                                   |
+-----------------------------------+
| 商品名稱 (最多顯示雙行，超出以... |
| 省略)                             |
+-----------------------------------+
| [免運標籤] [折價券標籤] (綠/紅字) |
+-----------------------------------+
| $999               已售出 1.2萬   |
+-----------------------------------+
```

  * **懸停狀態 (Hover Effect):**
    * 卡片上移：`transform: translateY(-2px);`
    * 陰影加深：`box-shadow: 0 2px 12px 0 rgba(0,0,0,0.12);`
    * 邊框變色：`border: 1px solid #EE4D2D;`
    * 顯示「尋找相似商品」浮動按鈕（部分版本）。

---

### 3.8 Footer (頁尾資訊)

Footer 的設計著重於建立使用者信任感，並提供豐富的 SEO 連結。

* **第一層 (客服與關於):**
  * 多欄 Flex 佈局。
  * **客服中心:** 幫助中心、蝦皮商城、付款方式、物流合作、退貨退款。
  * **關於蝦皮:** 聯絡我們、加入我們、蝦皮條款、隱私權政策、媒體報導。
* **第二層 (付款與物流):**
  * 付款方式：列出接受的信用卡品牌圖標 (Visa, MasterCard, JCB) 與轉帳圖標。
  * 物流合作：列出黑貓宅急便、郵局、7-11、全家、萊爾富、OK超商、蝦皮店到店的商標圖案。
* **第三層 (下載與關注):**
  * 左側：下載 APP 的 QR code。
  * 右側：社群媒體鏈接與商標。
* **第四層 (版權與宣告):**
  * 蝦皮在各國的網站導覽 (新加坡、馬來西亞、泰國、印尼、越南、菲律賓、巴西等)。
  * 公司註冊資訊、聯絡地址與版權所有宣告 (`© 2026 Shopee. All Rights Reserved.`)。

---

## 4. 關鍵互動行為與前端實作建議

### 4.1 倒計時器元件 (Countdown Timer)
利用 JS 的 `setInterval` 或 React 的 `useEffect` 控制時間差計算。
```javascript
// 計算剩餘時間的虛擬邏輯
const calculateTimeLeft = (targetDate) => {
  const difference = +new Date(targetDate) - +new Date();
  let timeLeft = {};
  if (difference > 0) {
    timeLeft = {
      hours: Math.floor(difference / (1000 * 60 * 60)),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60)
    };
  }
  return timeLeft;
};
```

### 4.2 商品瀑布流無限捲動 (Infinite Scroll)
為了讓使用者能不間斷瀏覽「每日新發現」，應使用 **Intersection Observer API** 進行懶加載與資料請求，避免傳統監聽 `scroll` 事件造成的效能瓶頸。
```javascript
const observer = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    // 觸發加載下一頁商品數據
    loadMoreProducts();
  }
}, { threshold: 1.0 });

observer.observe(document.querySelector('#infinite-scroll-trigger'));
```

### 4.3 圖片懶加載 (Image Lazy Loading)
首頁包含大量高畫質商品圖，所有圖片預設應使用 `loading="lazy"` 屬性，或使用佔位灰圖 (Skeleton Screen) 進行過渡，最佳化首次渲染時間 (LCP)。

---

## 5. 響應式佈局策略 (Mobile Responsive)

蝦皮購物在桌面端 (PC) 與行動端 (Mobile Web / App) 採用了不同的頁面呈現策略。在實作響應式時，應注意以下斷點 (Breakpoints) 轉換：

### 5.1 行動端版面調整關鍵 (斷點 `< 768px`)
* **Header 化簡:**
  * 隱藏複雜的 Topbar，僅保留最上方的「搜尋框」與「購物車/對話訊息」按鈕。
  * 搜尋框變為全寬輸入框，背景通常變為半透明或純白，並隨著下滑頁面而使 Header 背景漸變為橘色。
* **輪播與促銷:**
  * 右側的雙層靜態廣告看板隱藏，改為將所有 Banner 合併至左側輪播中，並支援手勢左右滑動 (Swipe)。
* **快捷入口:**
  * 由單行均分改為雙行滾動式 Grid，並配合橫向滾動條。
* **商品分類:**
  * 改為水平滑動選單或摺疊式選單，避免佔用行動端過多的垂直空間。
* **每日新發現商品卡片:**
  * 從原本的 6 欄網格改為 **雙欄網格 (2-Column Grid)**。
  * 卡片尺寸增大，以利於手指觸碰操作，並優化圖片與標題的可讀性。
* **Footer 折疊:**
  * 所有冗長的 SEO 與友情連結列表預設摺疊，改為手風琴 (Accordion) 選單，點擊標題才展開。

---

*本文件為蝦皮首頁 UI/UX 設計分析，可作為前端開發、頁面重構或進行相似電商專案開發時的架尋設計藍本。*
