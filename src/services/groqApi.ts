import type { SpeechSupportResponse } from '../types';

const API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const MODEL = 'llama-3.3-70b-versatile';

export async function generateSummary(apiKey: string, transcript: string): Promise<string> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        {
          role: 'system',
          content: 'あなたは会議内容をリアルタイムで整理する優秀なアシスタントです。必ず日本語で回答してください。',
        },
        {
          role: 'user',
          content: `以下の会議の文字起こしを指定のMarkdown形式で要約してください。

## 形式
## 現在の議題
（今話されているトピックを1〜2文で）

## ポイント整理
- 〇〇
- △△

## 気になるキーワード
- 〇〇、△△、□□

---
文字起こし:
${transcript}`,
        },
      ],
      temperature: 0.3,
      max_tokens: 512,
    }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error?.message || `API error: ${response.status}`);
  }

  const data = await response.json();
  return data.choices[0]?.message?.content || '';
}

export async function generateSpeechSupport(apiKey: string, transcript: string): Promise<SpeechSupportResponse> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        {
          role: 'system',
          content: `あなたは会議に参加している一人です。会議の内容を聞いて、自分が発言するとしたら何を言うかを考えてください。

【重要なルール】
- 会議内容の要約や繰り返しは絶対にしないでください
- 「〜について話されました」「〜が議論されています」のような客観的な説明は禁止です
- 必ず「私」が発言する形で、主体的な文章にしてください

【4つのカテゴリ】
1. questions（質問）: 話を聞いて「もっと詳しく知りたい」「確認したい」と思った点を質問する
   例: 「〜の部分、もう少し詳しく教えていただけますか？」「〜はいつまでに決める必要がありますか？」

2. opinions（意見）: 話を聞いて自分なりに考えた提案や見解を述べる
   例: 「〜という方法もあるのではないでしょうか」「私としては〜の方が良いと思います」

3. impressions（感想）: 話を聞いての率直な気持ちや反応を伝える
   例: 「〜の進捗、順調そうで安心しました」「〜の説明、とてもわかりやすかったです」

4. humors（ユーモア）: 場を和ませる軽い一言（皮肉や批判ではなく、ポジティブなもの）
   例: 「〜さん、さすがですね！」「それ、私も同じこと思ってました（笑）」

各カテゴリ2〜3件ずつ生成してください。
必ず以下のJSON形式のみを出力してください。説明文は不要です。

{
  "questions": ["質問1", "質問2"],
  "opinions": ["意見1", "意見2"],
  "impressions": ["感想1", "感想2"],
  "humors": ["ユーモア1", "ユーモア2"]
}`,
        },
        {
          role: 'user',
          content: `以下は今聞いている会議の内容です。この内容を踏まえて、あなたが会議参加者として発言するなら何を言いますか？

---
${transcript}
---

上記を聞いた参加者として、質問・意見・感想・ユーモアをJSON形式で出力してください。`,
        },
      ],
      temperature: 0.7,
      max_tokens: 512,
    }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error?.message || `API error: ${response.status}`);
  }

  const data = await response.json();
  const content = data.choices[0]?.message?.content || '';

  try {
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
  } catch {
    // fall through to default
  }

  return { questions: [], opinions: [], impressions: [], humors: [] };
}
