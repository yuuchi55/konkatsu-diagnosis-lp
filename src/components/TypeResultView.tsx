// ============================================================
// 婚活価値観タイプ診断の結果表示
// ------------------------------------------------------------
// engine から受け取った TypeResult を表示するだけ（ロジックなし）。
// CTAの優先順位：LINE登録が第一（軽い）、無料相談が第二（熱い人向け）。
// 設計の正本：_Brain/40_設計/診断LP導線改善パック_商品設計.md §8〜9
// ============================================================

import type { TypeResult } from '../data/typeResults';
import { ctaLinks, siteConfig } from '../data/config';

type Props = {
  result: TypeResult;
  onRetry: () => void;
};

export default function TypeResultView({ result, onRetry }: Props) {
  return (
    <div className="result">
      {/* タイプ名＋キャッチ */}
      <section className="result__score type-result__header">
        <p className="result__score-label">あなたの婚活価値観タイプは…</p>
        {/* タイプ別イラスト（public/img/types/{typeKey}.png。無ければ自動で非表示） */}
        <img
          className="type-result__image"
          src={`/img/types/${result.typeKey}.png`}
          alt=""
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
        <p className="type-result__name">{result.typeName}</p>
        <p className="result__score-summary">{result.catchCopy}</p>
      </section>

      {/* 強み */}
      <section className="result__block">
        <h2 className="result__heading">💪 あなたの強み</h2>
        <ul className="point-list">
          {result.strengths.map((s, i) => (
            <li key={i} className="point point--strength">
              <p className="point__desc">{s}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* つまずきポイント */}
      <section className="result__block">
        <h2 className="result__heading">🔍 つまずきやすいポイント</h2>
        <ul className="point-list">
          {result.pitfalls.map((p, i) => (
            <li key={i} className="point point--weakness">
              <p className="point__desc">{p}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 次の一歩 */}
      <section className="result__block">
        <h2 className="result__heading">👣 次の一歩</h2>
        <p className="type-result__advice">{result.advice}</p>
      </section>

      {/* 相談所がこう役立つ */}
      <section className="result__block type-result__agency">
        <h2 className="result__heading">🤝 {siteConfig.agencyName}がお手伝いできること</h2>
        <p className="type-result__advice">{result.agencyValue}</p>
      </section>

      {/* CTA：LINEが第一、無料相談が第二 */}
      <section className="result__cta">
        <p className="result__cta-message">
          診断結果をLINEに保存しませんか？
          <br />
          友だち追加で、「{result.typeName}」のあなたに合わせた
          「今日から見直せる婚活ポイント3つ」をお届けします。
        </p>
        <a className="cta-button cta-button--line" href={ctaLinks.line}>
          LINEで結果を受け取る
        </a>
        <p className="type-result__cta-note">
          しつこい配信はしません。不要になればブロックで大丈夫です。
        </p>
        <p className="result__cta-message type-result__cta-second">
          {result.ctaMessage}
          <br />
          無理な勧誘は一切ありません。
        </p>
        <a className="cta-button cta-button--primary" href={ctaLinks.consultation}>
          無料相談を予約する（オンラインOK・30分）
        </a>
      </section>

      <button type="button" className="retry-button" onClick={onRetry}>
        もう一度診断する
      </button>
    </div>
  );
}
