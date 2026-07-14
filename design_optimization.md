# 蝦皮購物 AI 社群小編內容排程系統 — 介面優化設計規格書 (UI/UX Design Spec)

本文件根據 [蝦皮首頁設計系統規範 (design.md)](file:///c:/Users/User/CODING%20PROJECT/open%20design%20web%20app/design.md) 以及 [蝦皮AI社群小編系統 PRD](file:///c:/Users/User/CODING%20PROJECT/open%20design%20web%20app/%E8%9D%A6%E7%9A%AEAI%E7%A4%BE%E7%BE%A4%E5%B0%8F%E7%B7%A8%E7%B3%BB%E7%B5%B1_PRD.md)，針對「蝦皮 AI 社群小編內容排程系統 (Shopee AI Social Media Manager)」進行了 UI/UX 與產品介面的深度優化設計。

---

## 1. 介面設計示意圖 (UI Mockup)

為了讓使用者能直觀地編輯文案並在發布前檢視效果，我們優化了「AI 貼文生成器」的介面佈局。以下為優化後的主畫面設計示意：

![蝦皮 AI 社群小編系統介面設計](file:///C:/Users/User/.gemini/antigravity/brain/f9311929-58c6-4bec-a60c-3ea41301361a/social_media_manager_ui_1783921654681.jpg)

---

## 2. 設計系統對齊 (Brand Design System Integration)

為保持與蝦皮購物生態系的一致性，並讓賣家在使用後台系統時感到熟悉且專業，系統將採用與蝦皮一致的設計語彙。

### 2.1 介面配色規範 (Color Scheme)
* **品牌主色 (Primary Accent)**：`#EE4D2D` (蝦皮橘)。用於主操作按鈕 (例如「生成文案」、「儲存排程」)、側邊欄選中狀態、進度條與重要頁籤。
* **強調色 (Action Accent)**：`#FF5722` (促銷珊瑚紅)。用於突顯優惠標籤、高急迫性的警告或提示資訊。
* **背景主色 (Background)**：`#F5F5F5` (淺灰色)。主要頁面底色，保持後台界面的乾淨清爽。
* **內容容器 (Surface)**：`#FFFFFF` (純白) 搭配微弱投影 (`box-shadow: 0 1px 4px rgba(0,0,0,0.05);`)。所有輸入表單、設定面板、平台預覽卡片均放置於此容器中，並使用 **`border-radius: 8px;`** 以符合 modern web 設計。
* **狀態標籤 (Status Badges)**：
  * 草稿 (Draft)：`#757575` (灰色背景，白色字)
  * 排程中 (Scheduled)：`#267FFF` (亮藍色背景，白色字)
  * 已發布 (Published)：`#2ECC71` (亮綠色背景，白色字)

### 2.2 字體與排版 (Typography)
* 全系統採用 `Inter`, `微軟正黑體` (`Microsoft JhengHei`), `sans-serif` 的無襯線字體，確保在中英文混合排版下具有極高的可讀性。
* 頁面標題採用 `20px` (Font Weight: `700`)；模組標題為 `16px` (Font Weight: `500`)；欄位標籤與正文為 `14px`；細部數據與提示字採用 `12px`。

---

## 3. 核心功能頁面優化 (Core Pages Optimization)

### 3.1 雙欄式「AI 貼文生成器」佈局 (AI Generator Screen)

傳統 AI 生成工具常讓使用者「在一個頁面輸入，跳轉到另一個頁面看結果」，操作摩擦力極大。我們將其優化為 **左右雙欄式即時對照版面**。

* **左欄：商品資訊與受眾痛點表單 (Input Form Card)**
  1. **品牌切換**：下拉式選單，可快速套用已儲存的品牌語氣（如：專業熱情、幽默搞笑）。
  2. **商品基本資訊**：商品名稱輸入框（帶有蝦皮熱門搜尋關鍵字自動完成提示，從搜尋 API 引入）。
  3. **核心賣點輸入**：可輸入折扣碼、特價資訊、商品特色等。
  4. **受眾心理痛點加成 (Audience Pain Points - 策略對齊)**：
     * 提供三個**快捷切換開關 (Toggle Switches)**，預設開啟：
       * 🚚 `免運驅動`：自動在生成文案中強調「滿額免運」、「超商免運」字樣。
       * 💰 `低門檻折扣`：強調「現折」、「高 CP 值」、「領券折上折」。
       * 🛡️ `安心保障`：自動帶入「蝦皮安心退」、「快速出貨」或「正品保證」等信任背書。
  5. **生成按鈕**：底色為蝦皮橘的「一鍵生成多平台文案」按鈕。
* **右欄：多平台擬真預覽視窗 (Multi-Platform Live Previews)**
  * 上方為頁籤切換列（Tabs），可選擇 **Facebook**, **Instagram**, **Threads**, **LINE OA**。
  * **動態預覽卡片 (Live Cards)**：
    * 模擬各社群平台真實的貼文格式。
    * 例如切換至 **Facebook** 時，預覽框內顯示：商家頭像、名稱、發布時間、生成文案（段落清晰、附帶適量表情符號 Emoji）、排版良好的購買連結，以及下方模擬的商品配圖。
    * 預覽框右上方設有 **「一鍵複製文案」** 與 **「下載模擬配圖」** 的浮動快捷鍵，便利小編手動發布。

### 3.2 品牌與語氣設定 (Brand & Tone Setup)
* **單頁卡片式管理**：避免複雜的多層級跳轉。將「品牌名稱」、「主要販售品類（Niche）」、「品牌語氣（Tone of Voice）」整理在一個精緻的表單卡片中。
* **語氣情境預覽**：當小編選擇「幽默搞笑」時，下方會即時顯示一段模擬該語氣的蝦皮促銷範例文案，讓小編在儲存前即可預期 AI 的生成風格。

### 3.3 貼文管理與排程行事曆 (Calendar & Management Grid)
* **行事曆視圖 (Calendar View)**：以月曆/週曆的形式直觀展示貼文排程。點擊行事曆上的日期，可直接彈出快速編輯視窗。
* **狀態快篩**：在頂部提供「草稿」、「排程中」、「已發布」的快篩頁籤，配合平台圖示（FB/IG/Threads/LINE），讓小編在一秒內找到目標貼文。
* **行事曆微過渡特效**：拖拽（Drag and Drop）行事曆中的貼文卡片即可自動修改發布時間 (`scheduled_time`)，並即時寫入 Supabase 資料庫，提供流暢的交互體驗。

---

## 4. 前端互動細節與動效設計 (Interaction & Animations)

為打造 Premium 級別的網頁體驗，系統應落實以下微動效：
* **骨架屏過渡 (Skeleton Loaders)**：點擊「生成文案」時，右側預覽區不會直接空白或顯示轉圈圖示，而是顯示具備淡入淡出脈衝特效的灰條骨架（模擬 FB/IG 貼文排版），減少使用者等待的焦慮感。
* **按鈕反饋 (Button Active States)**：所有的按鈕在 Hover 時背景色加深 10%，Active (點擊時) 縮小 2% (`transform: scale(0.98);`)。
* **表單焦點狀態 (Form Focus Status)**：輸入框獲得焦點時，邊框變為蝦皮橘色，並帶有微弱的橘色外發光 (`box-shadow: 0 0 0 2px rgba(238, 77, 45, 0.15);`)。

---

## 5. 後端 Supabase 與策略對齊優化

* **欄位優化 (posts table)**：
  * 新增 `audience_drive` 欄位（Text Array，儲存如 `['free_shipping', '安心退']`），用以記錄此貼文生成時使用了哪些受眾痛點策略。
* **欄位優化 (brand_settings table)**：
  * 新增 `default_hashtags` 欄位（Text Array），允許賣家設定常用的品牌 Hashtags，在 AI 生成文案時自動追加到末尾。

---

*本文件基於蝦皮品牌視覺基礎，針對 AI 社群小編系統進行了專屬優化，旨在提升操作效率、強化社群轉化率，並為前端工程提供精確的實作藍圖。*
