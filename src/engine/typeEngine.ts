// ============================================================
// 婚活価値観タイプ診断エンジン（ルールベース）
// ------------------------------------------------------------
// 回答（TypeAnswers）→ TypeResult を返します。
// 判定ロジック（_Brain/40_設計/診断LP導線改善パック_商品設計.md §5）：
//   1. 全回答の weights を軸ごとに合計する
//   2. 迷いスコア M >= M_THRESHOLD → じぶん軸さがし型
//   3. それ以外は 軸A（R vs C）× 軸B（S vs A）の多数決で4象限
//      同点は R / S 側（やさしい側）に倒す
// 既存の準備スコアエンジン（ruleBasedEngine）とは独立。契約は壊さない。
// ============================================================

import { typeQuestions } from '../data/typeQuestions';
import type { TypeAnswers, TypeAxisWeights } from '../data/typeQuestions';
import { typeResults } from '../data/typeResults';
import type { TypeKey, TypeResult } from '../data/typeResults';

/** タイプ診断エンジンの関数シグネチャ（将来AI化しても画面は変えない） */
export type TypeDiagnosisEngine = (answers: TypeAnswers) => Promise<TypeResult>;

/** 迷いスコアがこの値以上なら「じぶん軸さがし型」 */
const M_THRESHOLD = 7;

/** 回答から軸スコアを集計する（テストしやすいよう公開） */
export function tallyScores(answers: TypeAnswers): Required<TypeAxisWeights> {
  const total = { R: 0, C: 0, S: 0, A: 0, M: 0 };
  for (const q of typeQuestions) {
    const optionId = answers[q.id];
    const option = q.options.find((o) => o.id === optionId);
    if (!option) continue;
    for (const [axis, value] of Object.entries(option.weights)) {
      total[axis as keyof typeof total] += value;
    }
  }
  return total;
}

/** 軸スコアからタイプを決定する（テストしやすいよう公開） */
export function decideType(scores: Required<TypeAxisWeights>): TypeKey {
  if (scores.M >= M_THRESHOLD) return 'self_searching';
  const romantic = scores.R >= scores.C; // 同点はロマン側
  const slow = scores.S >= scores.A; // 同点はじっくり側
  if (romantic) return slow ? 'romantic_slow' : 'romantic_active';
  return slow ? 'realist_slow' : 'realist_active';
}

export const typeEngine: TypeDiagnosisEngine = async (answers) => {
  const scores = tallyScores(answers);
  return typeResults[decideType(scores)];
};
