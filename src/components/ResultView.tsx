// ============================================================
// 診断結果の表示
// ------------------------------------------------------------
// engine から受け取った DiagnosisResult を表示するだけ。
// ロジックは一切持ちません（表示専用）。
// ============================================================

import type { DiagnosisResult } from '../engine';
import { ctaLinks } from '../data/config';

type Props = {
  result: DiagnosisResult;
  /** もう一度診断するボタン用 */
  onRetry: () => void;
};

/** スコアに応じた帯の色クラス */
function scoreClass(score: number): string {
  if (score >= 80) return 'score--high';
  if (score >= 60) return 'score--mid';
  if (score >= 40) return 'score--low';
  return 'score--lowest';
}

export default function ResultView({ result, onRetry }: Props) {
  return (
    <div className="result">
      {/* スコア */}
      <section className={`result__score ${scoreClass(result.score)}`}>
        <p className="result__score-label">あなたの婚活準備スコア</p>
        <p className="result__score-value">
          {result.score}
          <span className="result__score-unit">/ 100</span>
        </p>
        <p className="result__score-summary">{result.scoreSummary}</p>
      </section>

      {/* 強み */}
      <section className="result__block">
        <h2 className="result__heading">💪 あなたの強み</h2>
        <ul className="point-list">
          {result.strengths.map((p, i) => (
            <li key={i} className="point point--strength">
              <p className="point__title">{p.title}</p>
              <p className="point__desc">{p.description}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 弱点 */}
      {result.weaknesses.length > 0 && (
        <section className="result__block">
          <h2 className="result__heading">🔍 気をつけたい弱点</h2>
          <ul className="point-list">
            {result.weaknesses.map((p, i) => (
              <li key={i} className="point point--weakness">
                <p className="point__title">{p.title}</p>
                <p className="point__desc">{p.description}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 今すぐ直すべき3つ */}
      <section className="result__block">
        <h2 className="result__heading">✅ 今すぐ直すべきポイント3つ</h2>
        <ol className="fix-list">
          {result.quickFixes.map((fix, i) => (
            <li key={i} className="fix">
              <span className="fix__num">{i + 1}</span>
              <span className="fix__text">{fix}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* プロフィール改善例 */}
      <section className="result__block">
        <h2 className="result__heading">✍️ プロフィール改善例</h2>
        <p className="profile__label">{result.profileExample.label}</p>
        <div className="profile">
          <div className="profile__col profile__col--before">
            <p className="profile__tag">Before</p>
            <p className="profile__text">{result.profileExample.before}</p>
          </div>
          <div className="profile__arrow">→</div>
          <div className="profile__col profile__col--after">
            <p className="profile__tag">After</p>
            <p className="profile__text">{result.profileExample.after}</p>
          </div>
        </div>
        <p className="profile__hint">💡 {result.profileExample.hint}</p>
      </section>

      {/* CTA */}
      <section className="result__cta">
        <p className="result__cta-message">{result.ctaMessage}</p>
        <a className="cta-button cta-button--primary" href={ctaLinks.consultation}>
          無料相談を予約する
        </a>
        <a className="cta-button cta-button--line" href={ctaLinks.line}>
          まずはLINEで相談する
        </a>
      </section>

      <button type="button" className="retry-button" onClick={onRetry}>
        もう一度診断する
      </button>
    </div>
  );
}
