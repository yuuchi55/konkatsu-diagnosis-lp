// ============================================================
// CTA（行動喚起）リンクの設定
// ------------------------------------------------------------
// 無料相談予約・LINE登録のURLはここにまとめています。
// 相談所ごとに実際の予約フォームやLINE公式アカウントのURLへ
// 差し替えてください。
// ============================================================

export const ctaLinks = {
  /** 無料相談予約フォームのURL */
  consultation: 'https://example.com/consultation',
  /** LINE公式アカウントの友だち追加URL */
  line: 'https://example.com/line',
} as const;

/** 診断モード：type=価値観タイプ診断（入口・拡散用） / score=準備スコア診断 */
export type DiagnosisMode = 'type' | 'score';

/** 相談所名など、画面に出す表示用テキスト */
export const siteConfig = {
  serviceName: '3分婚活価値観診断',
  // デモ用の架空相談所名。商談先ごとに差し替える
  agencyName: 'マリッジサロン ことのは',
  /**
   * URLに ?mode= 指定がないときに使うモード。
   * 従来の準備スコア診断に戻すには 'score' にする。
   */
  defaultMode: 'type' as DiagnosisMode,
} as const;
