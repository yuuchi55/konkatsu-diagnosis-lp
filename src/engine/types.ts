// ============================================================
// 診断エンジンの「契約書」
// ------------------------------------------------------------
// ここで定義する DiagnosisInput / DiagnosisResult / DiagnosisEngine
// の3つだけを、画面側もエンジン側も共通で参照します。
//
// この「形」さえ守れば、中身がルールベースでもAI APIでも
// 画面コードを一切変えずに差し替えられます（要件4・5）。
// ============================================================

/** 入力フォームの8項目。値はすべて questions.ts の選択肢idと対応します。 */
export type DiagnosisInput = {
  /** 年齢帯 */
  age: string;
  /** 性別 */
  gender: string;
  /** 婚活歴（活動期間） */
  duration: string;
  /** いつまでに結婚したいか */
  deadline: string;
  /** 現在の活動状況 */
  activity: string;
  /** マッチング数や交際経験 */
  matching: string;
  /** 写真・プロフィールへの自信 */
  profileConfidence: string;
  /** 一番の悩み */
  concern: string;
};

/** 強み・弱点などを構成する1項目（見出し＋説明文） */
export type DiagnosisPoint = {
  title: string;
  description: string;
};

/** プロフィール改善例（ビフォー／アフター形式） */
export type ProfileExample = {
  /** どんな観点の改善例か（例：自己紹介文 / 写真） */
  label: string;
  before: string;
  after: string;
  hint: string;
};

/** 診断結果。画面はこの形だけを受け取って表示します。 */
export type DiagnosisResult = {
  /** 婚活準備スコア（0〜100点満点） */
  score: number;
  /** スコアに対する一言サマリー */
  scoreSummary: string;
  /** 強み（0件以上） */
  strengths: DiagnosisPoint[];
  /** 弱点（0件以上） */
  weaknesses: DiagnosisPoint[];
  /** 今すぐ直すべきポイント（必ず3つ） */
  quickFixes: string[];
  /** プロフィール改善例 */
  profileExample: ProfileExample;
  /** 無料相談へのCTA文 */
  ctaMessage: string;
};

/**
 * 診断エンジンの関数シグネチャ。
 * 非同期(Promise)にしているのは、将来AI APIへ差し替えたときに
 * 通信待ちが発生しても画面コードを変えずに済むようにするためです。
 */
export type DiagnosisEngine = (input: DiagnosisInput) => Promise<DiagnosisResult>;
