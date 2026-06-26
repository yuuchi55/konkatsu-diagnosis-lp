// ============================================================
// ルールベース診断エンジン（MVPの中身）
// ------------------------------------------------------------
// 外部AIを使わず、入力に応じた「点数表」と「文章テンプレート」で
// 診断結果を組み立てます。
//
// 仕組みはシンプルです：
//   1. 5つの観点(axis)ごとに 0〜100点のサブスコアを計算
//   2. 重み付き平均で「婚活準備スコア(0〜100)」を算出
//   3. 高い観点 → 強み / 低い観点 → 弱点 として文章化
//   4. 低い観点や悩みに合わせて「今すぐ直すべき3つ」を選ぶ
//   5. 悩みに合わせてプロフィール改善例とCTA文を出す
//
// 点数や文言を調整したいときは、このファイル内の各テーブルを
// 編集するだけでOKです。
// ============================================================

import type {
  DiagnosisEngine,
  DiagnosisInput,
  DiagnosisPoint,
  DiagnosisResult,
  ProfileExample,
} from './types';

// ---- 評価する5つの観点 ----
type Axis = 'clarity' | 'action' | 'results' | 'profile' | 'experience';

const axisLabel: Record<Axis, string> = {
  clarity: '目標の明確さ',
  action: '行動量',
  results: '出会いの成果',
  profile: 'プロフィールの見せ方',
  experience: '活動の積み重ね',
};

// 各観点の重み（合計1.0）。重要度を変えたいときはここを調整。
const axisWeight: Record<Axis, number> = {
  clarity: 0.2,
  action: 0.25,
  results: 0.25,
  profile: 0.2,
  experience: 0.1,
};

// ---- 各入力 → サブスコア(0〜100) の対応表 ----

const clarityByDeadline: Record<string, number> = {
  within_1y: 100,
  within_2y: 80,
  within_3y: 60,
  if_good_person: 35,
  undecided: 20,
};

const actionByActivity: Record<string, number> = {
  agency: 90,
  app: 70,
  party: 70,
  introduction: 50,
  nothing: 15,
};

const resultsByMatching: Record<string, number> = {
  going_well: 95,
  date_no_continue: 65,
  match_no_date: 45,
  almost_none: 20,
};

const profileByConfidence: Record<string, number> = {
  high: 90,
  normal: 65,
  low: 40,
  none: 20,
};

const experienceByDuration: Record<string, number> = {
  just_started: 60,
  under_half_year: 70,
  half_to_one: 65,
  one_to_two: 50,
  over_two: 40,
};

/** 入力から5観点のサブスコアを計算（未知の値は中央値50で安全側に） */
function calcAxisScores(input: DiagnosisInput): Record<Axis, number> {
  const pick = (table: Record<string, number>, key: string) =>
    key in table ? table[key] : 50;

  return {
    clarity: pick(clarityByDeadline, input.deadline),
    action: pick(actionByActivity, input.activity),
    results: pick(resultsByMatching, input.matching),
    profile: pick(profileByConfidence, input.profileConfidence),
    experience: pick(experienceByDuration, input.duration),
  };
}

/** 重み付き平均で総合スコア(0〜100)を算出 */
function calcTotalScore(axisScores: Record<Axis, number>): number {
  let total = 0;
  (Object.keys(axisScores) as Axis[]).forEach((axis) => {
    total += axisScores[axis] * axisWeight[axis];
  });
  return Math.round(total);
}

/** スコア帯ごとの一言サマリー（やさしく寄り添うトーン） */
function buildScoreSummary(score: number): string {
  if (score >= 80) {
    return '婚活の土台はしっかり整っています。あと少しの工夫で、良いご縁がぐっと近づきます。';
  }
  if (score >= 60) {
    return 'いい流れができています。弱点を1つずつ整えれば、結果はもっとついてきます。';
  }
  if (score >= 40) {
    return '伸びしろがたくさんあります。今のつまずきは、ちょっとした見直しで変えられるものばかりです。';
  }
  return '今は少し立ち止まっているかもしれませんが、大丈夫です。順番に整えれば必ず前に進めます。';
}

// ---- 観点ごとの「強み」「弱点」文（高い/低いときに使う） ----

const strengthText: Record<Axis, DiagnosisPoint> = {
  clarity: {
    title: 'ゴールが明確',
    description: 'いつまでにどうなりたいかがはっきりしているので、行動に迷いが出にくいタイプです。',
  },
  action: {
    title: '行動できている',
    description: '出会いの場にしっかり身を置けています。結果につながる土台ができています。',
  },
  results: {
    title: '関係を築く力がある',
    description: 'マッチや交際まで進めているのは大きな強み。あと一歩を詰めれば成婚は近いです。',
  },
  profile: {
    title: '見せ方に自信がある',
    description: '写真やプロフィールに自信を持てているのは、第一印象づくりで有利な点です。',
  },
  experience: {
    title: '婚活に慣れてきている',
    description: '活動を続けてきた経験は財産です。やり方を少し変えるだけで成果が出やすい状態です。',
  },
};

const weaknessText: Record<Axis, DiagnosisPoint> = {
  clarity: {
    title: 'ゴールがあいまい',
    description: '結婚の時期や理想が定まっていないと、行動の優先順位がぶれやすくなります。',
  },
  action: {
    title: '出会いの量が不足',
    description: '今の活動量だと、そもそも出会える母数が少なくなりがちです。',
  },
  results: {
    title: 'あと一歩が続かない',
    description: 'マッチや交際の先で止まりやすい状態です。続け方のコツで改善できる部分です。',
  },
  profile: {
    title: '見せ方に伸びしろ',
    description: 'プロフィールや写真は、自信のなさがそのまま印象に出やすいところです。',
  },
  experience: {
    title: '同じやり方が長期化',
    description: '活動が長くなっている分、これまでのやり方を一度見直すタイミングかもしれません。',
  },
};

/** サブスコアから強み・弱点を組み立てる */
function buildStrengthsAndWeaknesses(axisScores: Record<Axis, number>): {
  strengths: DiagnosisPoint[];
  weaknesses: DiagnosisPoint[];
} {
  const axes = Object.keys(axisScores) as Axis[];
  const strengths: DiagnosisPoint[] = [];
  const weaknesses: DiagnosisPoint[] = [];

  axes.forEach((axis) => {
    if (axisScores[axis] >= 70) strengths.push(strengthText[axis]);
    if (axisScores[axis] <= 45) weaknesses.push(weaknessText[axis]);
  });

  // 強みが1つも無い場合は、相対的に一番高い観点を強みとして拾う
  if (strengths.length === 0) {
    const best = axes.reduce((a, b) => (axisScores[a] >= axisScores[b] ? a : b));
    strengths.push(strengthText[best]);
  }

  return { strengths, weaknesses };
}

// ---- 「今すぐ直すべき3つ」の候補ライブラリ ----
// 観点が低いとき / 特定の回答のときに出す改善アクション。
// priorityが小さいほど優先して採用します。

type FixCandidate = {
  priority: number;
  text: string;
  /** この候補を出す条件 */
  when: (input: DiagnosisInput, axes: Record<Axis, number>) => boolean;
};

const fixCandidates: FixCandidate[] = [
  {
    priority: 1,
    text: 'まず「いつまでに結婚したいか」を具体的な時期で決める。期限があると行動量が自然に変わります。',
    when: (input) => input.deadline === 'undecided' || input.deadline === 'if_good_person',
  },
  {
    priority: 1,
    text: '何もしていない期間をなくす。まずは相談所かアプリのどれか1つに登録して、出会いの母数を作りましょう。',
    when: (input) => input.activity === 'nothing',
  },
  {
    priority: 2,
    text: 'プロフィール写真をプロまたは自然光で撮り直す。第一印象の8割は写真で決まります。',
    when: (input, axes) => axes.profile <= 40 || input.profileConfidence === 'none',
  },
  {
    priority: 2,
    text: '自己紹介文を「価値観＋休日の過ごし方」中心に書き換える。条件の羅列より人柄が伝わります。',
    when: (input, axes) => axes.profile <= 65 && input.concern !== 'few_encounters',
  },
  {
    priority: 2,
    text: '申し込み・いいねの数を週ごとに目標化する。出会いの成果は、まず母数を増やすことから。',
    when: (input, axes) => axes.results <= 45 || input.concern === 'few_encounters',
  },
  {
    priority: 3,
    text: 'メッセージは「相手の話に質問を1つ添える」を徹底する。会話が続くと次の約束につながります。',
    when: (input) => input.concern === 'message_stops',
  },
  {
    priority: 3,
    text: '交際初期に「結婚観のすり合わせ」を早めに行う。続かない原因の多くは方向性のズレです。',
    when: (input) => input.concern === 'relationship_stops' || input.matching === 'date_no_continue',
  },
  {
    priority: 3,
    text: '相手に求める条件を「必須3つ」に絞る。選ぶ基準が定まると迷いが減ります。',
    when: (input) => input.concern === 'cannot_choose',
  },
  {
    priority: 3,
    text: '小さな成功体験を1つ作る。完璧を目指すより、まず1通返信が来る工夫から始めましょう。',
    when: (input) => input.concern === 'no_confidence' || input.profileConfidence === 'none',
  },
  {
    priority: 4,
    text: '婚活の時間を「週に1コマ」先に予定として確保する。後回しを防ぐ一番の方法です。',
    when: (input) => input.concern === 'no_time',
  },
  {
    priority: 5,
    text: '2年以上の活動なら、一度プロに棚卸ししてもらう。自分では気づけない癖が見つかります。',
    when: (input) => input.duration === 'over_two',
  },
];

// 候補が3つに満たないときの汎用フォールバック
const fallbackFixes: string[] = [
  'プロフィールを月に1回見直して、少しずつ更新する習慣をつける。',
  '会えた相手には24時間以内にお礼の連絡をする。丁寧さは印象に残ります。',
  '週の終わりに「今週の出会い」を振り返り、次の一手を1つ決める。',
];

/** 条件に合う改善アクションを優先度順に3つ選ぶ */
function buildQuickFixes(input: DiagnosisInput, axes: Record<Axis, number>): string[] {
  const matched = fixCandidates
    .filter((c) => c.when(input, axes))
    .sort((a, b) => a.priority - b.priority)
    .map((c) => c.text);

  const fixes = [...matched];
  for (const fb of fallbackFixes) {
    if (fixes.length >= 3) break;
    if (!fixes.includes(fb)) fixes.push(fb);
  }
  return fixes.slice(0, 3);
}

// ---- 悩み別のプロフィール改善例 ----

const profileExamples: Record<string, ProfileExample> = {
  few_encounters: {
    label: '自己紹介文（出会いを増やす）',
    before: 'はじめまして。真剣に婚活しています。よろしくお願いします。',
    after:
      'はじめまして！休日はカフェ巡りと映画が好きで、最近は朝活も始めました。一緒に美味しいお店を開拓できる方とご縁があれば嬉しいです。',
    hint: '具体的な趣味と「一緒に〇〇したい」を入れると、相手が会話のきっかけを掴みやすくなります。',
  },
  message_stops: {
    label: '最初のメッセージ',
    before: 'はじめまして。よろしくお願いします。',
    after:
      'はじめまして！プロフィールのカフェ巡りが気になりました。〇〇さんのお気に入りのお店ってどんなところですか？',
    hint: '相手のプロフィールに触れ、答えやすい質問を1つ添えると返信率が上がります。',
  },
  relationship_stops: {
    label: '価値観の伝え方',
    before: '優しい人が好きです。',
    after:
      '将来は休日に一緒に料理をしたり、お互いの仕事を応援し合える関係が理想です。家族との時間も大切にしたいです。',
    hint: '結婚後の生活が想像できる言葉にすると、合う相手とだけ深く進めます。',
  },
  cannot_choose: {
    label: '条件の見せ方',
    before: '年収〇〇万以上、身長〇〇cm以上、〇〇な人希望です。',
    after:
      '一緒にいて自然体でいられる方が理想です。価値観が近ければ、細かい条件はあまり気にしません。',
    hint: '条件の羅列を減らすと、間口が広がり「選べない」状態から抜け出せます。',
  },
  no_confidence: {
    label: '写真の選び方',
    before: '何年も前の写真／加工が強い写真をメインにしている。',
    after:
      '自然光・上半身・自然な笑顔の最近の写真をメインに。サブに趣味中の1枚を添える。',
    hint: '「今の自分」が伝わる写真の方が、会ったときのギャップがなく安心感を与えます。',
  },
  no_time: {
    label: 'プロフィールの効率化',
    before: '忙しくてあまりログインできていません。',
    after:
      '平日は忙しいですが、週末は時間を作れます。テンポよくやりとりして、早めにお会いできたら嬉しいです。',
    hint: '活動ペースを先に伝えると、相手も予定を合わせやすくミスマッチが減ります。',
  },
};

const defaultProfileExample: ProfileExample = profileExamples.few_encounters;

function buildProfileExample(input: DiagnosisInput): ProfileExample {
  return profileExamples[input.concern] ?? defaultProfileExample;
}

/** スコア帯に応じたCTA文（無料相談へ誘導） */
function buildCtaMessage(score: number): string {
  if (score >= 80) {
    return '土台が整っている今が、プロと作戦を立てる絶好のタイミングです。無料相談で「あと一歩」を一緒に詰めませんか？';
  }
  if (score >= 60) {
    return '弱点さえ整えば一気に前進できる段階です。無料相談で、あなたに合った次の一手を具体的に決めましょう。';
  }
  if (score >= 40) {
    return '伸びしろが大きい今こそ相談のしどきです。無料相談で、つまずきの原因と直し方を一緒に整理しませんか？';
  }
  return 'ひとりで抱え込まなくて大丈夫です。無料相談で現状を棚卸しして、最初の一歩を一緒に決めましょう。';
}

/**
 * ルールベース診断のメイン関数。
 * DiagnosisEngine 型に合わせて async（Promise返し）にしています。
 */
export const ruleBasedEngine: DiagnosisEngine = async (
  input: DiagnosisInput,
): Promise<DiagnosisResult> => {
  const axisScores = calcAxisScores(input);
  const score = calcTotalScore(axisScores);
  const { strengths, weaknesses } = buildStrengthsAndWeaknesses(axisScores);

  return {
    score,
    scoreSummary: buildScoreSummary(score),
    strengths,
    weaknesses,
    quickFixes: buildQuickFixes(input, axisScores),
    profileExample: buildProfileExample(input),
    ctaMessage: buildCtaMessage(score),
  };
};

// デバッグ・将来のAIプロンプト生成用に観点ラベルを公開
export { axisLabel };
