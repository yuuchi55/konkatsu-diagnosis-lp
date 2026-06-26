// ============================================================
// 婚活価値観タイプ診断の設問定義（15問）
// ------------------------------------------------------------
// 設計の正本：_Brain/40_設計/診断LP導線改善パック_商品設計.md §5
// 軸A（結婚観）= R:ロマン / C:条件
// 軸B（動き方）= S:じっくり / A:積極
// M = 迷いスコア。合計が閾値以上で「じぶん軸さがし型」になる。
// 質問文・選択肢を変えるときはこのファイルだけを編集します。
// ============================================================

/** 選択肢が持つ軸スコア（足し込み式） */
export type TypeAxisWeights = {
  R?: number;
  C?: number;
  S?: number;
  A?: number;
  M?: number;
};

export type TypeQuestionOption = {
  id: string;
  label: string;
  weights: TypeAxisWeights;
};

export type TypeQuestion = {
  /** 回答の集計キー */
  id: string;
  text: string;
  options: TypeQuestionOption[];
};

/** 回答の入れ物：設問id → 選択肢id */
export type TypeAnswers = Record<string, string>;

export const typeQuestions: TypeQuestion[] = [
  // ---- 軸A：結婚観（Q1〜6） ----
  {
    id: 'a1',
    text: '結婚相手を選ぶとき、最後の決め手になるのは？',
    options: [
      { id: 'feel', label: '一緒にいて落ち着く・好きという気持ち', weights: { R: 1 } },
      { id: 'cond', label: '生活設計や条件が現実的に合うこと', weights: { C: 1 } },
      { id: 'unsure', label: '正直、まだ決め手がわからない', weights: { M: 1 } },
    ],
  },
  {
    id: 'a2',
    text: '「条件は合うけれど、ときめかない人」とのお見合い。あなたは？',
    options: [
      { id: 'feel', label: '気持ちが動かないなら難しい', weights: { R: 1 } },
      { id: 'cond', label: 'まず会ってみる。気持ちは後からついてくることもある', weights: { C: 1 } },
      { id: 'unsure', label: '迷って答えが出ないことが多い', weights: { M: 1 } },
    ],
  },
  {
    id: 'a3',
    text: '理想の出会い方に近いのは？',
    options: [
      { id: 'feel', label: '自然な流れでお互いに惹かれ合う', weights: { R: 1 } },
      { id: 'cond', label: 'お互いの希望を確認したうえで会う', weights: { C: 1 } },
      { id: 'unsure', label: 'イメージがまだ湧かない', weights: { M: 1 } },
    ],
  },
  {
    id: 'a4',
    text: '年収・住まいなどの条件について',
    options: [
      { id: 'feel', label: '気持ちが合えば条件は柔軟に考えたい', weights: { R: 1 } },
      { id: 'cond', label: '譲れない条件は最初にはっきりさせたい', weights: { C: 1 } },
      { id: 'unsure', label: '何を条件にすべきかわからない', weights: { M: 1 } },
    ],
  },
  {
    id: 'a5',
    text: '結婚を考えるいちばんの理由は？',
    options: [
      { id: 'feel', label: '好きな人と人生を一緒に歩みたいから', weights: { R: 1 } },
      { id: 'cond', label: '将来の安心や生活の安定のため', weights: { C: 1 } },
      { id: 'unsure', label: 'まわりの結婚や年齢の焦りが大きいかも', weights: { M: 1 } },
    ],
  },
  {
    id: 'a6',
    text: '初デートで重視するのは？',
    options: [
      { id: 'feel', label: '会話の楽しさ・フィーリング', weights: { R: 1 } },
      { id: 'cond', label: '価値観や生活感のすり合わせ', weights: { C: 1 } },
      { id: 'unsure', label: '何を見ればいいかわからない', weights: { M: 1 } },
    ],
  },
  // ---- 軸B：動き方（Q7〜12） ----
  {
    id: 'b1',
    text: '気になる人ができたら？',
    options: [
      { id: 'slow', label: '時間をかけてじっくり関係を深めたい', weights: { S: 1 } },
      { id: 'active', label: '早めに距離を縮めたい', weights: { A: 1 } },
      { id: 'unsure', label: 'どう動けばいいかわからない', weights: { M: 1 } },
    ],
  },
  {
    id: 'b2',
    text: '同時に複数の人とやりとりすることに',
    options: [
      { id: 'slow', label: '抵抗がある。一人ずつ向き合いたい', weights: { S: 1 } },
      { id: 'active', label: '比較できるので効率的だと思う', weights: { A: 1 } },
      { id: 'unsure', label: '抵抗はあるが、正解がわからない', weights: { M: 1 } },
    ],
  },
  {
    id: 'b3',
    text: '婚活のペースとして心地よいのは？',
    options: [
      { id: 'slow', label: '月1〜2人とじっくり会う', weights: { S: 1 } },
      { id: 'active', label: 'できるだけ多くの人と会う', weights: { A: 1 } },
      { id: 'unsure', label: 'まだ動けていない', weights: { M: 1 } },
    ],
  },
  {
    id: 'b4',
    text: 'お見合いやデートの誘いへの返事は？',
    options: [
      { id: 'slow', label: 'しっかり考えてから返したい', weights: { S: 1 } },
      { id: 'active', label: '迷ったらまず会ってみる', weights: { A: 1 } },
      { id: 'unsure', label: '決められず保留にしがち', weights: { M: 1 } },
    ],
  },
  {
    id: 'b5',
    text: '交際から結婚までの期間は？',
    options: [
      { id: 'slow', label: '時間をかけて確かめたい', weights: { S: 1 } },
      { id: 'active', label: 'いい人なら早く決めたい', weights: { A: 1 } },
      { id: 'unsure', label: '考えたことがない', weights: { M: 1 } },
    ],
  },
  {
    id: 'b6',
    text: '婚活がうまくいかないとき、あなたは？',
    options: [
      { id: 'slow', label: '一度立ち止まってやり方を見直す', weights: { S: 1 } },
      { id: 'active', label: '行動量を増やして打開する', weights: { A: 1 } },
      { id: 'unsure', label: '何が悪いのかわからず止まってしまう', weights: { M: 1 } },
    ],
  },
  // ---- 自己理解（Q13〜15） ----
  {
    id: 'm1',
    text: '結婚相手に求めるものを「3つ」すぐ言えますか？',
    options: [
      { id: 'yes', label: '言える', weights: {} },
      { id: 'maybe', label: 'なんとなくなら', weights: { M: 1 } },
      { id: 'no', label: '言えない', weights: { M: 2 } },
    ],
  },
  {
    id: 'm2',
    text: 'いまの婚活のやり方に自信はありますか？',
    options: [
      { id: 'yes', label: 'ある程度ある', weights: {} },
      { id: 'maybe', label: 'あまりない', weights: { M: 1 } },
      { id: 'no', label: 'まったくない・始め方がわからない', weights: { M: 2 } },
    ],
  },
  {
    id: 'm3',
    text: '婚活について本音で相談できる相手はいますか？',
    options: [
      { id: 'yes', label: 'いる', weights: {} },
      { id: 'maybe', label: 'いない・友人には話しにくい', weights: { M: 1 } },
      { id: 'no', label: '誰にも話せず一人で抱えている', weights: { M: 2 } },
    ],
  },
];
