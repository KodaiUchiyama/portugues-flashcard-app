// =============================================================
// レッスン一覧インデックス
// 新しいレッスンを追加するたびに、ここに1行追加する
// =============================================================

const LESSONS_INDEX = [

  {
    id: "2026-04-01",
    date: "2026-04-01",
    title: "AULA 3: Viagens Inteligentes e Econômicas",
    theme: "旅行・節約",
    dataVar: "LESSON_DATA_20260401",
    dataPath: "lessons/2026-04-01/flashcards-data.js",
  },

  {
    id: "2026-04-16",
    date: "2026-04-16",
    title: "AULA 4: Processo Comunicativo e Vocabulário do Trabalho",
    theme: "コミュニケーション・仕事",
    dataVar: "LESSON_DATA_20260416",
    dataPath: "lessons/2026-04-16/flashcards-data.js",
  },

  {
    id: "2026-04-23",
    date: "2026-04-23",
    title: "AULA 5: Microexpressões e Vocabulário da Casa",
    theme: "リアクション表現・家",
    dataVar: "LESSON_DATA_20260423",
    dataPath: "lessons/2026-04-23/flashcards-data.js",
  },

  {
    id: "2026-04-30",
    date: "2026-04-30",
    title: "AULA 6: Paradoxo Brasileiro — Suavização e Conectores Naturais",
    theme: "ブラジル文化・会話の自然さ",
    dataVar: "LESSON_DATA_20260430",
    dataPath: "lessons/2026-04-30/flashcards-data.js",
  },

  {
    id: "2026-05-14",
    date: "2026-05-14",
    title: "AULA 7: Suavização, Diminutivos e Conectores Vivos",
    theme: "言葉の和らげ方・縮小辞・接続詞",
    dataVar: "LESSON_DATA_20260514",
    dataPath: "lessons/2026-05-14/flashcards-data.js",
  },

  {
    id: "2026-05-21",
    date: "2026-05-21",
    title: "AULA 8: Emoção na Fala — Interjeições e Expressividade",
    theme: "感情表現・イントネーション",
    dataVar: "LESSON_DATA_20260521",
    dataPath: "lessons/2026-05-21/flashcards-data.js",
  },

  {
    id: "2026-06-03",
    date: "2026-06-03",
    title: "AULA 9: Falar Errado Não Tem Problemas — Reparação e Fluência Social",
    theme: "言い直し戦略・会話の流暢さ",
    dataVar: "LESSON_DATA_20260603",
    dataPath: "lessons/2026-06-03/flashcards-data.js",
  },

  {
    id: "2026-06-11",
    date: "2026-06-11",
    title: "AULA 10: Conversando Sobre Nossa Experiência na Disney de Tóquio",
    theme: "感情表現・旅行体験を語る",
    dataVar: "LESSON_DATA_20260611",
    dataPath: "lessons/2026-06-11/flashcards-data.js",
  },

  {
    id: "2026-06-17",
    date: "2026-06-17",
    title: "AULA 11: Disney de Tóquio — Experiências, Opiniões e Compreensão Oral",
    theme: "体験語彙・意見表現・聞き取り",
    dataVar: "LESSON_DATA_20260617",
    dataPath: "lessons/2026-06-17/flashcards-data.js",
  },

  {
    id: "2026-06-24",
    date: "2026-06-24",
    title: "AULA 12: Copa do Mundo 2026 — Vocabulário do Futebol",
    theme: "サッカー・ワールドカップ実況表現",
    dataVar: "LESSON_DATA_20260624",
    dataPath: "lessons/2026-06-24/flashcards-data.js",
  },

  {
    id: "2026-07-15",
    date: "2026-07-15",
    title: "AULA 13: Copa do Mundo — Análise Pós-jogo e Expressões Idiomáticas",
    theme: "試合後分析・サッカー慣用句・ポジション名",
    dataVar: "LESSON_DATA_20260715",
    dataPath: "lessons/2026-07-15/flashcards-data.js",
  },

  {
    id: "2026-07-22",
    date: "2026-07-22",
    title: "AULA 14: Expressando Opiniões — Concordar, Discordar e Prever",
    theme: "意見表現・同意・反論・予測",
    dataVar: "LESSON_DATA_20260722",
    dataPath: "lessons/2026-07-22/flashcards-data.js",
  },

  {
    id: "2026-07-23",
    date: "2026-07-23",
    title: "AULA 15: Sábado à Tarde com os Amigos — Churrasco e Conversa Natural",
    theme: "チュラスコ・自然な会話・挨拶",
    dataVar: "LESSON_DATA_20260723",
    dataPath: "lessons/2026-07-23/flashcards-data.js",
  },

  {
    id: "2026-07-30",
    date: "2026-07-30",
    title: "AULA 16: O Assunto Muda Sozinho — Clima e Conectores",
    theme: "話題転換・天気の会話・接続詞",
    dataVar: "LESSON_DATA_20260730",
    dataPath: "lessons/2026-07-30/flashcards-data.js",
  },

  {
    id: "2026-08-06",
    date: "2026-08-06",
    title: "AULA 17: Como é o Japão? — Falando da Vida no Japão",
    theme: "日本での生活を語る・意見を展開する",
    dataVar: "LESSON_DATA_20260806",
    dataPath: "lessons/2026-08-06/flashcards-data.js",
  },

  {
    id: "2026-08-13",
    date: "2026-08-13",
    title: "AULA 18: Como Vocês Se Conheceram? — Contando a História do Casal",
    theme: "馴れ初め・過去の出来事の整理・家族の呼称",
    dataVar: "LESSON_DATA_20260813",
    dataPath: "lessons/2026-08-13/flashcards-data.js",
  },

  {
    id: "2026-08-20",
    date: "2026-08-20",
    title: "AULA 19: O Café da Minha Esposa — Empreendedorismo e Comida Mineira",
    theme: "起業ストーリー・ミナス料理・お店の説明",
    dataVar: "LESSON_DATA_20260820",
    dataPath: "lessons/2026-08-20/flashcards-data.js",
  },

  {
    id: "2026-08-27",
    date: "2026-08-27",
    title: "AULA 20: Coisas que Você Fazia Quando Era Criança",
    theme: "子供時代の思い出・ブラジルの教育制度",
    dataVar: "LESSON_DATA_20260827",
    dataPath: "lessons/2026-08-27/flashcards-data.js",
  },

  {
    id: "2026-09-03",
    date: "2026-09-03",
    title: "AULA 21: Se Você Ganhasse Muito Dinheiro — Período Hipotético",
    theme: "仮定法・条件文（Se + imperfeito do subjuntivo, futuro do pretérito）",
    dataVar: "LESSON_DATA_20260903",
    dataPath: "lessons/2026-09-03/flashcards-data.js",
  },

  {
    id: "2026-09-10",
    date: "2026-09-10",
    title: "AULA 22: Primeiros Trabalhos — Voz Ativa e Passiva",
    theme: "初めての仕事を語る・能動態と受動態",
    dataVar: "LESSON_DATA_20260910",
    dataPath: "lessons/2026-09-10/flashcards-data.js",
  },

  {
    id: "2026-09-17",
    date: "2026-09-17",
    title: "AULA 23: Preparação para Viagem para a China",
    theme: "中国旅行の準備・会話のきっかけ作り",
    dataVar: "LESSON_DATA_20260917",
    dataPath: "lessons/2026-09-17/flashcards-data.js",
  },

  {
    id: "2026-09-24",
    date: "2026-09-24",
    title: "AULA 24: Comida Chinesa e China no Mapa",
    theme: "中華料理の文化・地図で見る中国・日本・ブラジル",
    dataVar: "LESSON_DATA_20260924",
    dataPath: "lessons/2026-09-24/flashcards-data.js",
  },

  {
    id: "2026-10-01",
    date: "2026-10-01",
    title: "AULA 25: Preços e Números — Costumar + Infinitivo",
    theme: "値段を語る文法（costumar）・数字の読み方",
    dataVar: "LESSON_DATA_20261001",
    dataPath: "lessons/2026-10-01/flashcards-data.js",
  },

  {
    id: "2026-11-05",
    date: "2026-11-05",
    title: "AULA 26: Economia, Geografia e Objetos do Dia a Dia",
    theme: "経済構造・地理語彙・身の回りの物",
    dataVar: "LESSON_DATA_20261105",
    dataPath: "lessons/2026-11-05/flashcards-data.js",
  },

  {
    id: "2026-11-12",
    date: "2026-11-12",
    title: "AULA 27: A Classe Média da China — Aumentar e Diminuir",
    theme: "経済・社会変化を語る語彙と文法（aumentar/diminuir, se + indicativo）",
    dataVar: "LESSON_DATA_20261112",
    dataPath: "lessons/2026-11-12/flashcards-data.js",
  },

  {
    id: "2026-11-19",
    date: "2026-11-19",
    title: "AULA 28: As Muralhas da China — Comparações e Voz Passiva",
    theme: "規模の比較表現・受動態（demorar/levar + ser construído）",
    dataVar: "LESSON_DATA_20261119",
    dataPath: "lessons/2026-11-19/flashcards-data.js",
  },

  {
    id: "2026-11-26",
    date: "2026-11-26",
    title: "AULA 29: Roteiro de Viagem — Planejando a China",
    theme: "旅程を語る語彙・北京とサンパウロの比較・観光の日程",
    dataVar: "LESSON_DATA_20261126",
    dataPath: "lessons/2026-11-26/flashcards-data.js",
  },

  {
    id: "2026-12-03",
    date: "2026-12-03",
    title: "AULA 30: Viajando com a Família Brasileira",
    theme: "家族旅行の調整表現（combinar, esperar, concordar, discordar, descansar）",
    dataVar: "LESSON_DATA_20261203",
    dataPath: "lessons/2026-12-03/flashcards-data.js",
  },

  {
    id: "2026-12-10",
    date: "2026-12-10",
    title: "AULA 31: Problemas Durante a Viagem",
    theme: "旅行中のトラブル・esperança/esperar・天候・遅刻の文化差",
    dataVar: "LESSON_DATA_20261210",
    dataPath: "lessons/2026-12-10/flashcards-data.js",
  },

  {
    id: "2026-12-22",
    date: "2026-12-22",
    title: "AULA 32: Comer Juntos à Mesa",
    theme: "食事を分け合う語彙・学校制度の話",
    dataVar: "LESSON_DATA_20261222",
    dataPath: "lessons/2026-12-22/flashcards-data.js",
  },

  {
    id: "2026-12-24",
    date: "2026-12-24",
    title: "AULA 33: Pedindo Comida e Comentando o Restaurante",
    theme: "レストランでの注文表現・接客・会計についてのコメント",
    dataVar: "LESSON_DATA_20261224",
    dataPath: "lessons/2026-12-24/flashcards-data.js",
  },

  // 次のレッスンはここに追加:

];
