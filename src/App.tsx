// ============================================================
// アプリ本体
// ------------------------------------------------------------
// 役割は「フォーム画面」と「結果画面」の切り替えだけ。
// 診断ロジックは engine の diagnose() / typeEngine に任せています。
//
// 2つの診断モードを持ちます（URLの ?mode= で切替）：
//   type  … 婚活価値観タイプ診断（入口・拡散用。デフォルト）
//   score … 婚活準備スコア診断（従来のMVP。intentが高い人向け）
// ============================================================

import { useState } from 'react';
import DiagnosisForm from './components/DiagnosisForm';
import ResultView from './components/ResultView';
import TypeDiagnosisForm from './components/TypeDiagnosisForm';
import TypeResultView from './components/TypeResultView';
import { diagnose } from './engine';
import type { DiagnosisInput, DiagnosisResult } from './engine';
import { typeEngine } from './engine/typeEngine';
import type { TypeAnswers } from './data/typeQuestions';
import type { TypeResult } from './data/typeResults';
import { siteConfig } from './data/config';
import type { DiagnosisMode } from './data/config';

/** URLの ?mode= からモードを決める（指定なしは siteConfig.defaultMode） */
function resolveMode(): DiagnosisMode {
  const param = new URLSearchParams(window.location.search).get('mode');
  if (param === 'type' || param === 'score') return param;
  return siteConfig.defaultMode;
}

export default function App() {
  const [mode] = useState<DiagnosisMode>(resolveMode);
  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const [typeResult, setTypeResult] = useState<TypeResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (input: DiagnosisInput) => {
    setLoading(true);
    setError(null);
    try {
      const r = await diagnose(input);
      setResult(r);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) {
      setError(e instanceof Error ? e.message : '診断に失敗しました。');
    } finally {
      setLoading(false);
    }
  };

  const handleTypeSubmit = async (answers: TypeAnswers) => {
    setLoading(true);
    setError(null);
    try {
      const r = await typeEngine(answers);
      setTypeResult(r);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) {
      setError(e instanceof Error ? e.message : '診断に失敗しました。');
    } finally {
      setLoading(false);
    }
  };

  const handleRetry = () => {
    setResult(null);
    setTypeResult(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app">
      <main className="app__main">
        {error && <p className="app__error">{error}</p>}
        {mode === 'type' ? (
          typeResult ? (
            <TypeResultView result={typeResult} onRetry={handleRetry} />
          ) : (
            <TypeDiagnosisForm onSubmit={handleTypeSubmit} loading={loading} />
          )
        ) : result ? (
          <ResultView result={result} onRetry={handleRetry} />
        ) : (
          <DiagnosisForm onSubmit={handleSubmit} loading={loading} />
        )}
      </main>
      <footer className="app__footer">
        <p>
          {siteConfig.serviceName}（デモ） / 提供：{siteConfig.agencyName}
        </p>
        <p className="app__footer-note">
          ※本診断は一般的な傾向をもとにした目安です。詳しくは無料相談でご相談ください。
        </p>
      </footer>
    </div>
  );
}
