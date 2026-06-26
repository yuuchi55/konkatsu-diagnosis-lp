// ============================================================
// 婚活価値観タイプ診断のフォーム
// ------------------------------------------------------------
// 導入画面（安心材料＋タイプ一覧）→ 15問を1問ずつ表示します。
// 設問の増減は data/typeQuestions.ts の編集だけで反映されます。
// ============================================================

import { useState } from 'react';
import { typeQuestions } from '../data/typeQuestions';
import type { TypeAnswers } from '../data/typeQuestions';
import { typeCatalog } from '../data/typeResults';
import { siteConfig } from '../data/config';

type Props = {
  /** 全問回答されたら呼ばれる */
  onSubmit: (answers: TypeAnswers) => void;
  loading?: boolean;
};

export default function TypeDiagnosisForm({ onSubmit, loading = false }: Props) {
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<TypeAnswers>({});

  // ---- 導入画面 ----
  if (!started) {
    return (
      <div className="form">
        <header className="form__header">
          <p className="form__eyebrow">{siteConfig.serviceName}</p>
          <h1 className="form__title">3分でわかる、あなたの婚活価値観タイプ</h1>
          <p className="form__lead">
            全15問・無料。あなたの結婚観と動き方から、5つのタイプを診断します。
          </p>
        </header>

        {/* ヒーロー画像（public/img/hero.png。無ければ自動で非表示） */}
        <img
          className="form__hero"
          src="/img/hero.png"
          alt=""
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />

        <section className="type-intro">
          <h2 className="type-intro__heading">あなたはどのタイプ？</h2>
          <ul className="type-intro__list">
            {typeCatalog.map((t) => (
              <li key={t.typeName} className="type-intro__item">
                <span className="type-intro__name">{t.typeName}</span>
                <span className="type-intro__oneliner">{t.oneLiner}</span>
              </li>
            ))}
          </ul>
          <p className="type-intro__assurance">
            匿名OK・登録不要でその場で結果がわかります（所要約3分）
          </p>
        </section>

        <div className="form__footer">
          <button type="button" className="cta-button" onClick={() => setStarted(true)}>
            無料で診断をはじめる
          </button>
        </div>
      </div>
    );
  }

  // ---- 質問画面（1問ずつ） ----
  const question = typeQuestions[current];
  const isLast = current === typeQuestions.length - 1;

  const select = (optionId: string) => {
    if (loading) return;
    const next = { ...answers, [question.id]: optionId };
    setAnswers(next);
    if (isLast) {
      onSubmit(next);
    } else {
      setCurrent(current + 1);
    }
  };

  return (
    <div className="form">
      <div className="progress">
        <div
          className="progress__bar"
          style={{ width: `${(current / typeQuestions.length) * 100}%` }}
        />
        <span className="progress__label">
          {current + 1} / {typeQuestions.length} 問
        </span>
      </div>

      <div className="question question--single">
        <p className="question__text">
          <span className="question__num">Q{current + 1}</span>
          {question.text}
        </p>
        <div className="options options--column">
          {question.options.map((opt) => {
            const selected = answers[question.id] === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                className={`option ${selected ? 'option--selected' : ''}`}
                aria-pressed={selected}
                disabled={loading}
                onClick={() => select(opt.id)}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {current > 0 && (
        <button
          type="button"
          className="retry-button"
          disabled={loading}
          onClick={() => setCurrent(current - 1)}
        >
          ← ひとつ前に戻る
        </button>
      )}
      {loading && <p className="form__note">診断中…</p>}
    </div>
  );
}
