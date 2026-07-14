# **產品需求文件 (PRD)：蝦皮 AI 社群小編內容排程系統**

**文件版本：** v1.0

**更新日期：** 2026-07-08

**產品名稱：** 蝦皮 AI 社群小編內容排程系統 (Shopee AI Social Media Manager)

## **1\. 產品概述 (Product Overview)**

### **1.1 產品背景**

蝦皮賣家需要頻繁在多個社群平台（FB, IG, Threads, LINE OA）曝光商品與活動以導流。然而，構思符合各平台調性且能精準打中蝦皮買家痛點的文案，極度耗時費力。

### **1.2 產品目標**

打造一個輕量級的網頁應用，整合品牌設定與 AI 生成能力，自動產出針對「蝦皮目標客群」優化的多平台貼文草稿，並提供資料庫排程管理功能，大幅降低賣家的社群營運成本。

## **2\. 目標受眾與策略對齊 (Target Audience & Strategy)**

本系統需區分「系統使用者」與「內容受眾」：

* **系統使用者 (Users)：** 蝦皮中小型賣家、品牌社群小編。他們需要提升產文效率、集中管理發布排程。  
* **內容受眾 (Content Consumers \- 對齊先前分析)：**  
  AI 產出文案時，系統底層的 Prompt 需自動帶入以下**蝦皮核心客群痛點**作為生成依據：  
  * **誘因驅動：** 強調「免運」、「低門檻折扣」、「高 CP 值」（打中貪小便宜心理）。  
  * **效率與便利：** 強調「快速出貨」、「超商取貨好方便」、「搜尋品名就能找到」（打中懶得逛街心理）。  
  * **安心保障：** 提及「蝦皮安心退」、「退換貨無負擔」（提供安全感）。

## **3\. 核心功能規格 (Core Features)**

### **3.1 品牌設定模組 (Brand Settings)**

讓 AI 認識賣家的品牌，確保產出文案不脫離品牌調性。

* **功能需求：**  
  * 設定品牌名稱、主要販售品類（如：服飾、3C小物、生活雜貨）。  
  * 設定品牌語氣 (Tone of Voice)：例如「專業熱情」、「幽默搞笑」、「溫柔文青」、「直接促銷」。

### **3.2 AI 貼文生成模組 (AI Content Generation)**

使用者輸入商品資訊，系統一鍵產出對應平台的文案。

* **輸入欄位：**  
  * 商品/活動名稱。  
  * 核心賣點（如：夏季冰絲材質、滿299免運）。  
  * 目標發布平台（複選：Facebook, Instagram, Threads, LINE OA）。  
* **生成邏輯 (Platform-Specific Output)：**  
  * **Facebook：** 著重導購連結、互動問答，文案結構完整。  
  * **Instagram：** 著重視覺描述、Emoji 使用、自動生成熱門 Hashtags。  
  * **Threads：** 偏向短文、幽默、引發共鳴的「廢文感」或閒聊語氣。  
  * **LINE OA：** 著重急迫性、直接促銷、清晰的 Call to Action (CTA) 按鈕引導。

### **3.3 貼文管理與排程模組 (Content Management & Scheduling)**

文案產出後的 CRUD (新增、查詢、修改、刪除) 管理。

* **功能需求：**  
  * **草稿編輯：** 允許使用者手動微調 AI 生成的文案。  
  * **排程設定：** 選擇預計發布的日期與時間。  
  * **狀態管理：** 標記貼文狀態（草稿 Draft / 排程中 Scheduled / 已發布 Published）。  
  * **總覽列表：** 依據時間軸或平台篩選檢視所有貼文。

## **4\. 系統架構與資料庫設計 (Architecture & Supabase Setup)**

系統後端與資料庫採用 **Supabase** 進行建置。

### **4.1 資料表設計建議 (Table: posts)**

| 欄位名稱 (Column) | 資料型別 (Type) | 說明 (Description) |
| :---- | :---- | :---- |
| id | UUID (Primary Key) | 貼文唯一識別碼 |
| title | Text | 內部辨識用標題 (如：7月免運活動) |
| content | Text | 貼文內文 |
| platform | Varchar | FB / IG / Threads / LINE |
| status | Varchar | draft / scheduled / published |
| scheduled\_time | Timestamp | 預計發布時間 |
| created\_at | Timestamp | 建立時間 |
| updated\_at | Timestamp | 最後更新時間 |

### **4.2 資料表設計建議 (Table: brand\_settings)**

*(可做為單一設定檔或支援多品牌)*

| 欄位名稱 (Column) | 資料型別 (Type) | 說明 (Description) |
| :---- | :---- | :---- |
| id | UUID (Primary Key) | 設定檔識別碼 |
| brand\_name | Varchar | 品牌名稱 |
| niche | Varchar | 販售品類 |
| tone | Varchar | 品牌語氣 |

## **5\. 後續開發與迭代建議 (Future Iterations)**

* **Phase 1 (MVP \- 本階段)：** 實現網頁端 AI 生成文案、並能儲存至 Supabase 進行狀態標記與檢視。*(不含自動發文，小編需手動複製貼上發布)*  
* **Phase 2：** 串接各平台官方 API (Meta Graph API, LINE Messaging API)，實現時間到「自動發布」功能。  
* **Phase 3：** 匯入蝦皮賣場數據或連結，AI 自動抓取商品圖文生成貼文。