/**
 * 人格観測プロトタイプの日本語文言。
 */

export const observe = {
  meta: {
    title: 'COSMIC ID — DAY SIGNALを観測する',
    description: '16の場面質問から、今のあなたに現れやすいDAY SIGNALを観測します。'
  },
  nav: {
    atlas: 'COSMIC ATLAS',
    legal: '法務・プライバシー',
    language: '言語を切り替える'
  },
  landing: {
    eyebrow: 'PERSONALITY OBSERVATORY',
    headline: 'あなたは、ひとつのタイプでは終わらない。',
    body: '16の場面質問から、今のあなたに現れやすい「DAY SIGNAL」を観測します。',
    start: '観測を始める',
    resume: '前回の観測を見る',
    noIdentity: '名前も生年月日も必要ありません',
    age: '18歳以上向け・約2〜3分',
    sampleTitle: 'それぞれの光り方がある',
    methodTitle: 'これは何を観測するもの？',
    methodBody: '人との関わり方、動き始めるタイミング、情報の捉え方、変化との付き合い方を4つの連続した軸で見ます。人を固定する心理検査ではなく、自己理解と会話のための一つの見方です。',
    privacy: '回答はこのブラウザ内で計算されます。生の回答は保存・送信しません。',
    atlasLead: '生年月日から19の物語を読む既存版はこちら'
  },
  quiz: {
    eyebrow: 'DAY SIGNAL OBSERVATION',
    count: (current, total) => `${current} / ${total}`,
    progress: (current, total) => `質問${total}問中${current}問目`,
    prompt: '今の自分に近い位置を選んでください',
    scale: ['左に近い', '少し左', 'どちらもある', '少し右', '右に近い'],
    back: '戻る',
    next: '次へ',
    reveal: '結果を観測する',
    skip: '今回は答えない',
    insufficientTitle: 'もう少しだけ観測が必要です',
    insufficientBody: '8問以上に答えるとDAY SIGNALを表示できます。答えにくい質問は、そのままスキップして構いません。',
    continue: '質問に戻る'
  },
  questions: {
    'initiation-1': {
      prompt: '友達との予定がまだ決まっていないとき',
      left: 'まず案を出して動かす',
      right: 'みんなの反応を見てから案を出す'
    },
    'initiation-2': {
      prompt: '初めて触るアプリや道具を前にしたとき',
      left: '使い方や人の様子を見てから始める',
      right: '触りながら試す'
    },
    'initiation-3': {
      prompt: '会話に少し沈黙が生まれたとき',
      left: '相手が話し始める余白を残す',
      right: '新しい話題を置く'
    },
    'initiation-4': {
      prompt: '誰かと小さなすれ違いが起きたとき',
      left: '早めに連絡して動かす',
      right: '気持ちと言葉を整理してから連絡する'
    },
    'resonance-1': {
      prompt: '友達が落ち込んでいると気づいたとき',
      left: '気持ちの近くにいて一緒に考える',
      right: '相手が話せるまで距離と時間を守る'
    },
    'resonance-2': {
      prompt: 'グループで意見が割れたとき',
      left: '自分が妥当だと思う基準を示す',
      right: '全員が受け入れやすい点を探す'
    },
    'resonance-3': {
      prompt: '初対面の人と話すとき',
      left: '相手のテンポに合わせる',
      right: '普段の自分のテンポを保つ'
    },
    'resonance-4': {
      prompt: '誰かと一緒に作業するとき',
      left: 'それぞれ集中して必要な時だけ合わせる',
      right: 'こまめに状態を共有する'
    },
    'sensemaking-1': {
      prompt: '新しいことを学ぶとき',
      left: 'まず具体例と手順を知りたい',
      right: 'まず全体像と意味を知りたい'
    },
    'sensemaking-2': {
      prompt: '映画や物語を見終わったあと',
      left: '隠れたテーマや象徴を考える',
      right: '印象的な場面や事実を思い返す'
    },
    'sensemaking-3': {
      prompt: '問題を考えるとき',
      left: 'いま確認できる事実から組み立てる',
      right: 'まだ見えていない可能性から考える'
    },
    'sensemaking-4': {
      prompt: '誰かに贈り物を選ぶとき',
      left: '二人だけに分かる意味を持つもの',
      right: '実際に使いやすいもの'
    },
    'motion-1': {
      prompt: 'うまく続いている方法があるとき',
      left: '少しずつ完成度を上げる',
      right: '新しい方法を試して流れを変える'
    },
    'motion-2': {
      prompt: '旅行の予定を考えるとき',
      left: 'その場で変えられる余白を多く残す',
      right: '安心して動ける計画を作る'
    },
    'motion-3': {
      prompt: '「自分らしさ」について考えるとき',
      left: '変わっても残る中心があると思う',
      right: '時期によって別の自分になってよいと思う'
    },
    'motion-4': {
      prompt: '自分の部屋や作業環境について',
      left: '気分に合わせて配置を変える',
      right: '慣れた配置を育てる'
    }
  },
  vectors: {
    initiation: { name: '起動', negative: '受け取る', positive: '動かす' },
    resonance: { name: '共鳴', negative: '境界', positive: '同調' },
    sensemaking: { name: '解釈', negative: '具体', positive: '意味' },
    motion: { name: '変化', negative: '育てる', positive: '変える' }
  },
  result: {
    eyebrow: 'YOUR COSMIC PASSPORT',
    observed: '今回観測されたDAY SIGNAL',
    keywords: 'SIGNALS',
    vectors: '4つの観測ベクトル',
    details: 'このシグナルの現れ方',
    visible: '外から見えやすい姿',
    strength: '力として現れるとき',
    cost: '強くなりすぎたとき',
    experiment: '小さな観測実験',
    adjacent: type => `隣接するシグナル：${type}`,
    boundary: '二つのシグナルの境界に近い結果です。場面によって両方が現れるかもしれません。',
    provisional: '答えた質問が少ないため、今回は暫定的な観測です。',
    note: 'これは人格の断定ではなく、今の回答から見える一つの傾向です。',
    restart: 'もう一度観測する',
    delete: 'この端末の結果を削除',
    deleted: '保存された結果を削除しました',
    nightEyebrow: 'NEXT OBSERVATION',
    nightTitle: 'NIGHT GRAVITY',
    nightBody: '同じ行動の奥にある欲求や価値観を観測する次の層です。DAY SIGNALの入口を検証した後に追加します。',
    atlas: 'COSMIC ATLASへ進む'
  },
  share: {
    title: 'Cosmic Passportをシェア',
    body: '見せたい形を選んで、そのまま保存できます。名前と生年月日は入りません。',
    story: 'Story',
    feed: 'Feed',
    x: 'X',
    save: '画像を保存',
    native: 'シェアする',
    copy: '投稿文をコピー',
    copied: '投稿文をコピーしました',
    failed: 'シェア画像を作成できませんでした',
    cardEyebrow: 'COSMIC ID / DAY SIGNAL',
    cardCta: 'あなたのシグナルは？',
    caption: type => `私のDAY SIGNALは ${type} でした。あなたは？\n#COSMICID #DAYSIGNAL`
  },
  types: {
    torch: {
      name: 'TORCH',
      ja: '火を灯す人',
      tagline: 'まだ動いていない場所に、最初の熱をつくる。',
      keywords: ['INITIATE', 'ENERGIZE'],
      visible: '反応が早く、場の最初の一歩をつくる人に見えやすいでしょう。',
      strength: '開始、励まし、熱量の伝播。誰も動けない時に入口をつくれます。',
      cost: '周囲の準備が整う前に、場の速度まで決めてしまうことがあります。',
      experiment: '始める前に、一人の反応を待ってみる。'
    },
    prism: {
      name: 'PRISM',
      ja: '見方を変える人',
      tagline: '見慣れた世界に、別の光を通す。',
      keywords: ['REFRAME', 'IMAGINE'],
      visible: '比喩や発想、異なる見方で会話を動かす人に見えやすいでしょう。',
      strength: '再解釈、創造性、意味づけ。見落とされた可能性を見つけられます。',
      cost: '可能性を増やしすぎて、一つの結論へ降りにくくなることがあります。',
      experiment: '一つの見方を、今日だけ採用してみる。'
    },
    bridge: {
      name: 'BRIDGE',
      ja: '人をつなぐ人',
      tagline: '離れた人と考えの間に、通り道をつくる。',
      keywords: ['CONNECT', 'TRANSLATE'],
      visible: '人の共通点を見つけ、自然に関係をつなぐ人に見えやすいでしょう。',
      strength: '翻訳、仲介、協働。異なる立場の間に会話を生み出せます。',
      cost: '全員をつなぐために、自分の立場が薄くなることがあります。',
      experiment: '橋をかける前に、自分の岸を言葉にする。'
    },
    harbor: {
      name: 'HARBOR',
      ja: '場を守る人',
      tagline: '人が安心して戻れる、静かな場所をつくる。',
      keywords: ['STEADY', 'HOLD'],
      visible: '急かさず、安心していられる雰囲気をつくる人に見えやすいでしょう。',
      strength: '安定、受容、継続。関係や習慣を時間をかけて育てられます。',
      cost: '他者の荷物まで、静かに引き受けてしまうことがあります。',
      experiment: '守らなくてよいものを一つ決める。'
    },
    compass: {
      name: 'COMPASS',
      ja: '方向を示す人',
      tagline: '迷いの中から、次に進める方向を見つける。',
      keywords: ['DIRECT', 'STRUCTURE'],
      visible: '混乱した情報を整理し、進む方向を示す人に見えやすいでしょう。',
      strength: '判断、構造化、責任。複雑な状況に実行可能な道筋をつくれます。',
      cost: '不確実さを早く閉じ、他者の探索時間まで短くすることがあります。',
      experiment: '決める前に、まだ分からないことを一つ残す。'
    },
    echo: {
      name: 'ECHO',
      ja: '響きを受け取る人',
      tagline: '言葉になる前の気配を受け取り、返す。',
      keywords: ['LISTEN', 'SENSE'],
      visible: '空気や感情の変化を細かく受け取る人に見えやすいでしょう。',
      strength: '傾聴、共感、ニュアンスの理解。言葉にならないものを大切にできます。',
      cost: '相手の感情と自分の感情の境界が薄くなることがあります。',
      experiment: 'これは誰の感情かを、一度だけ分けてみる。'
    },
    comet: {
      name: 'COMET',
      ja: '流れを変える人',
      tagline: '停滞した軌道に、新しい速度を持ち込む。',
      keywords: ['SHIFT', 'EXPLORE'],
      visible: '新しい刺激と速度を持ち込み、停滞を崩す人に見えやすいでしょう。',
      strength: '変革、勇気、突破。動かなかった状況に新しい選択肢をつくれます。',
      cost: '変化の強さで、自分や周囲を消耗させることがあります。',
      experiment: '変える前に、残したいものを一つ選ぶ。'
    },
    lens: {
      name: 'LENS',
      ja: '解像する人',
      tagline: '見過ごされた細部から、全体の輪郭を見つける。',
      keywords: ['OBSERVE', 'CLARIFY'],
      visible: 'すぐに結論を出さず、細部と構造を観察する人に見えやすいでしょう。',
      strength: '洞察、精度、発見。小さな違和感から重要な輪郭を見つけられます。',
      cost: '十分に分かるまで、自分の考えを外へ出さないことがあります。',
      experiment: '完成前の観察を、一度だけ共有する。'
    }
  }
};
