// ============================================================
// 診断エンジンの窓口（差し替えスイッチ）
// ------------------------------------------------------------
// 画面側は必ずこの diagnose() だけを呼びます。
// 「どのエンジンを使うか」をこの1ファイルで切り替えられるので、
// ルールベース → AI への移行はここを1行変えるだけで完了します。
// ============================================================

import type { DiagnosisEngine } from './types';
import { ruleBasedEngine } from './ruleBasedEngine';
// import { aiEngine } from './aiEngine'; // ← AIに切り替えるときコメントを外す

// 現在使うエンジンを選択（MVPはルールベース）
const activeEngine: DiagnosisEngine = ruleBasedEngine;
// const activeEngine: DiagnosisEngine = aiEngine; // ← こちらに差し替えるだけ

/** 画面から呼ぶ唯一の診断関数 */
export const diagnose: DiagnosisEngine = (input) => activeEngine(input);

// 型も窓口からまとめて再エクスポート（画面側のimportを楽にする）
export type {
  DiagnosisInput,
  DiagnosisResult,
  DiagnosisPoint,
  ProfileExample,
  DiagnosisEngine,
} from './types';
