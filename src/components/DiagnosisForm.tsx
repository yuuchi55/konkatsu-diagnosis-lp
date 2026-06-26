// ============================================================
// 入力フォーム
// ------------------------------------------------------------
// data/questions.ts の定義をそのまま画面に描画します。
// 設問を増減したいときは questions.ts を編集するだけで、
// このファイルは触らなくてOKな作りにしています。
// ============================================================

import { useState } from 'react';
import { questions } from '../data/questions';
import type { DiagnosisInput } from '../engine';

type Props = {
  /** 全項目が入力されたら呼ばれる */
  onSubmit: (input: DiagnosisInput) => void;
  /** 診断中（AI化したときのローディング表示用） */
  loading?: boolean;
};

// 回答の入れ物（最初は全部空）
const emptyAnswers: Partial<DiagnosisInput> = {};

export default function DiagnosisForm({ onSubmit, loading = false }: Props) {
  const [answers, setAnswers] = useState<Partial<DiagnosisInput>>(emptyAnswers);

  const select = (key: keyof DiagnosisInput, optionId: string) => {
    setAnswers((prev) => ({ ...prev, [key]: optionId }));
  };

  // 全項目が選択済みか
  const allAnswered = questions.every((q) => answers[q.key]);
  const answeredCount = questions.filter((q) => answers[q.key]).length;

  const handleSubmit = () => {
    if (!allAnswered || loading) return;
    onSubmit(answers as DiagnosisInput);
  };

  return (
    <div className="form">
      <header className="form__header">
        <p className="form__eyebrow">3分婚活診断AI</p>
        <h1 className="form__title">あなたの婚活準備度を100点満点で診断</h1>
        <p className="form__lead">
          8つの質問に答えるだけ。強み・弱点・今すぐ直すべきポイントがわかります。
        </p>
      </header>

      <div className="progress">
        <div
          className="progress__bar"
          style={{ width: `${(answeredCount / questions.length) * 100}%` }}
        />
        <span className="progress__label">
          {answeredCount} / {questions.length} 問
        </span>
      </div>

      <ol className="questions">
        {questions.map((q, index) => (
          <li key={q.key} className="question">
            <p className="question__text">
              <span className="question__num">Q{index + 1}</span>
              {q.text}
            </p>
            {q.hint && <p className="question__hint">{q.hint}</p>}
            <div className="options">
              {q.options.map((opt) => {
                const selected = answers[q.key] === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`option ${selected ? 'option--selected' : ''}`}
                    aria-pressed={selected}
                    onClick={() => select(q.key, opt.id)}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </li>
        ))}
      </ol>

      <div className="form__footer">
        <button
          type="button"
          className="cta-button"
          disabled={!allAnswered || loading}
          onClick={handleSubmit}
        >
          {loading ? '診断中…' : '診断結果を見る'}
        </button>
        {!allAnswered && (
          <p className="form__note">すべての質問に答えると診断できます。</p>
        )}
      </div>
    </div>
  );
}
