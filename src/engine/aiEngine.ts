// ============================================================
// AI診断エンジン（将来用のひな形 / 今は未使用）
// ------------------------------------------------------------
// ルールベースをAI(Claude / OpenAI)に差し替えるときは、この
// ファイルを実装して engine/index.ts の activeEngine を
// aiEngine に変えるだけです。画面コードの変更は不要です。
//
// 【重要・セキュリティ】
// APIキーをブラウザ(フロント)に置くと盗まれます。本番では必ず
// サーバー側(API Route / Cloud Functions など)を1枚はさみ、
// この関数からはそのサーバーのエンドポイントを呼ぶ構成にします。
//   ブラウザ → 自前サーバー(キー保管) → Claude/OpenAI API
// ============================================================

import type { DiagnosisEngine, DiagnosisResult } from './types';

// AIに返してほしいJSONの形（= DiagnosisResult）をそのまま指示に使えます。
// 下のプロンプトはClaude/OpenAIどちらでも流用できる雛形です。
const SYSTEM_PROMPT = `あなたは経験豊富な結婚相談所のカウンセラーです。
入力された婚活状況をもとに、やさしく寄り添うトーンで診断してください。
必ず次のJSON形式だけを返してください（前後に説明文を付けない）:
{
  "score": 0〜100の整数,
  "scoreSummary": "スコアへの一言",
  "strengths": [{ "title": "", "description": "" }],
  "weaknesses": [{ "title": "", "description": "" }],
  "quickFixes": ["", "", ""],   // 必ず3つ
  "profileExample": { "label": "", "before": "", "after": "", "hint": "" },
  "ctaMessage": "無料相談へ誘導する一文"
}`;

export const aiEngine: DiagnosisEngine = async (input): Promise<DiagnosisResult> => {
  // ▼ 実装イメージ（自前サーバー経由で呼ぶ例）。今はコメントのまま。
  //
  // const res = await fetch('/api/diagnose', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ systemPrompt: SYSTEM_PROMPT, input }),
  // });
  // if (!res.ok) throw new Error('診断APIの呼び出しに失敗しました');
  // const result = (await res.json()) as DiagnosisResult;
  // return result;

  void input;
  void SYSTEM_PROMPT;
  throw new Error(
    'aiEngine はまだ未実装です。engine/aiEngine.ts を実装し、engine/index.ts で有効化してください。',
  );
};
