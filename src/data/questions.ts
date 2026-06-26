// ============================================================
// 入力フォームの項目定義
// ------------------------------------------------------------
// 質問文や選択肢を変えたいときは、このファイルだけを編集します。
// ここで決めた option.id が、そのまま診断エンジン(ruleBasedEngine)
// の判定キーになります。idは変更するとロジック側の対応も必要なので注意。
// ============================================================

import type { DiagnosisInput } from '../engine/types';

/** 1つの選択肢 */
export type QuestionOption = {
  id: string;
  label: string;
};

/** 1つの設問。keyはDiagnosisInputの項目名と一致させます。 */
export type Question = {
  /** DiagnosisInput のどの項目に対応するか */
  key: keyof DiagnosisInput;
  /** 画面に表示する質問文 */
  text: string;
  /** 補足説明（任意） */
  hint?: string;
  options: QuestionOption[];
};

export const questions: Question[] = [
  {
    key: 'age',
    text: '年齢帯を教えてください',
    options: [
      { id: '20s_early', label: '20代前半' },
      { id: '20s_late', label: '20代後半' },
      { id: '30s_early', label: '30代前半' },
      { id: '30s_late', label: '30代後半' },
      { id: '40s', label: '40代' },
      { id: '50plus', label: '50代以上' },
    ],
  },
  {
    key: 'gender',
    text: '性別を教えてください',
    options: [
      { id: 'male', label: '男性' },
      { id: 'female', label: '女性' },
      { id: 'other', label: '回答しない' },
    ],
  },
  {
    key: 'duration',
    text: '婚活を始めてどれくらいですか？',
    options: [
      { id: 'just_started', label: '始めたばかり（3ヶ月未満）' },
      { id: 'under_half_year', label: '半年未満' },
      { id: 'half_to_one', label: '半年〜1年' },
      { id: 'one_to_two', label: '1〜2年' },
      { id: 'over_two', label: '2年以上' },
    ],
  },
  {
    key: 'deadline',
    text: 'いつまでに結婚したいですか？',
    options: [
      { id: 'within_1y', label: '1年以内' },
      { id: 'within_2y', label: '2年以内' },
      { id: 'within_3y', label: '3年以内' },
      { id: 'if_good_person', label: 'いい人がいれば' },
      { id: 'undecided', label: 'まだ具体的に決めていない' },
    ],
  },
  {
    key: 'activity',
    text: '今、主にどんな方法で活動していますか？',
    options: [
      { id: 'agency', label: '結婚相談所' },
      { id: 'app', label: 'マッチングアプリ' },
      { id: 'party', label: '婚活パーティ・イベント' },
      { id: 'introduction', label: '知人からの紹介' },
      { id: 'nothing', label: '特に何もしていない' },
    ],
  },
  {
    key: 'matching',
    text: 'マッチングや交際の状況に近いものは？',
    options: [
      { id: 'almost_none', label: 'ほとんど出会えていない' },
      { id: 'match_no_date', label: 'マッチはするが交際まで進まない' },
      { id: 'date_no_continue', label: '交際まで進むが続かない' },
      { id: 'going_well', label: '順調にやりとりできている' },
    ],
  },
  {
    key: 'profileConfidence',
    text: '写真・プロフィールに自信はありますか？',
    options: [
      { id: 'none', label: '全く自信がない' },
      { id: 'low', label: 'あまりない' },
      { id: 'normal', label: '普通' },
      { id: 'high', label: '自信がある' },
    ],
  },
  {
    key: 'concern',
    text: '今、一番の悩みは何ですか？',
    options: [
      { id: 'few_encounters', label: '出会いが少ない' },
      { id: 'message_stops', label: 'メッセージが続かない' },
      { id: 'relationship_stops', label: '交際が続かない' },
      { id: 'cannot_choose', label: '誰を選べばいいか分からない' },
      { id: 'no_confidence', label: '自分に自信が持てない' },
      { id: 'no_time', label: '婚活にかける時間がない' },
    ],
  },
];
