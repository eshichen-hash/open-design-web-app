export async function generateSocialPosts({ productName, sellingPoints, drives, tone, brandName, niche }) {
  const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY;
  if (!apiKey) {
    throw new Error('未設定 VITE_OPENROUTER_API_KEY');
  }

  const driveTexts = [];
  if (drives.freeShipping) driveTexts.push('強調「滿額免運」或「免運費」');
  if (drives.discount) driveTexts.push('強調「限時折扣」或「超值優惠」');
  if (drives.guarantee) driveTexts.push('強調「蝦皮安心退」保障');

  const systemPrompt = `
你是一位專業的蝦皮社群小編，深諳電商導購文案技巧。
你的任務是根據使用者提供的商品資訊，一次性生成 4 個不同平台（Facebook, Instagram, Threads, LINE OA）的社群貼文。

【品牌資訊】
- 品牌名稱：${brandName || '未指定'}
- 販售品類：${niche || '未指定'}
- 品牌語氣：${tone || '專業熱情'}

【客群痛點加成（必須在文案中靈活運用）】
${driveTexts.length > 0 ? driveTexts.join('\n') : '無特別指定痛點加成'}

【平台特性規範】
1. Facebook (facebook)：著重導購連結、互動問答，文案結構完整，適合圖文並茂，需有明確的行動呼籲 (CTA)。
2. Instagram (instagram)：著重視覺描述、大量合適的 Emoji、文末必須加上 5-8 個相關的熱門 Hashtags。
3. Threads (threads)：偏向短文、幽默、引發共鳴的「廢文感」或閒聊語氣，不要太像生硬的廣告。
4. LINE OA (line)：著重急迫性、直接促銷、字數精簡、清晰的 CTA 引導點擊購買。

請務必以 **JSON** 格式回覆，不要包含任何 markdown 標記或額外說明，JSON 格式如下：
{
  "facebook": "FB的貼文內容...",
  "instagram": "IG的貼文內容...",
  "threads": "Threads的貼文內容...",
  "line": "LINE的貼文內容..."
}
`;

  const userPrompt = `
【商品 / 活動名稱】
${productName}

【核心賣點】
${sellingPoints || '無特別提供'}

請幫我生成貼文！
`;

  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'http://localhost:5173/', // OpenRouter 要求
      'X-Title': 'Shopee AI Social Manager', // OpenRouter 要求
    },
    body: JSON.stringify({
      model: 'deepseek/deepseek-v4-flash', // 依據使用者指定
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      response_format: { type: 'json_object' }
    })
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error?.message || '呼叫 OpenRouter API 發生錯誤');
  }

  const data = await response.json();
  try {
    const result = JSON.parse(data.choices[0].message.content);
    return result;
  } catch (e) {
    throw new Error('AI 回覆的格式不正確，無法解析 JSON');
  }
}
