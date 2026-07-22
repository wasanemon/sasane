/**
 * 日本語辞書 — サイト上の UI テキストはすべてこのファイルに集約する。
 *
 * 韓国語・英語を追加するときは、このファイルを src/i18n/locales/ko.ts 等に
 * コピーして値を翻訳し、src/i18n/index.ts の dictionaries に登録する。
 * （キー構造は `Dictionary` 型として共有されるため、翻訳漏れは型エラーになる）
 */
export const ja = {
  meta: {
    siteName: '楽音（sasane）OFFICIAL SITE',
    description:
      'シンガー・モデル 楽音（ささね / sasane）のオフィシャルサイト。オリジナル曲「mosi mosi?」配信中。NEWS・MUSIC・MOVIE・PROFILE・LINKS。',
  },

  a11y: {
    skipToContent: '本文へスキップ',
    mainNav: 'メインナビゲーション',
    externalLink: '外部サイトへ移動します',
  },

  nav: {
    top: 'TOP',
    news: 'NEWS',
    music: 'MUSIC',
    movie: 'MOVIE',
    profile: 'PROFILE',
    links: 'LINKS',
  },

  call: {
    statusBar: 'SASANE MOBILE',
    incoming: '着信中…',
    callerName: 'sasane',
    callerEmoji: '🦋🍓',
    subText: 'video call…?',
    answer: '応答する',
    skip: 'スキップ',
    answerHint: '応答するとサイトが開きます',
  },

  home: {
    heroRoles: '🦋 SINGER / MODEL 🍓',
    heroName: '楽音',
    heroReading: '（ささね）',
    catchCopy: 'もしもし、きこえてる？',
    subCopy: 'シンガー・モデル 楽音（ささね）オフィシャルサイト',
    latestLabel: 'LATEST RELEASE',
    latestListen: '「mosi mosi?」を聴く',
    newsHeading: 'NEWS',
    newsMore: 'NEWSをもっと見る',
    ticker: [
      '「mosi mosi?」全世界配信中',
      'TikTok総再生30億回突破',
      '日韓TikTok楽曲ランキング同時1位',
    ],
    tickerPause: 'STOP ⏸',
    tickerPlay: 'PLAY ▶',
    tickerLabel: 'トピックス',
  },

  news: {
    title: 'NEWS',
    lead: '楽音に関するお知らせ',
    empty: 'お知らせは準備中です',
    backToList: 'NEWS一覧へ戻る',
    categories: {
      info: 'INFO',
      release: 'RELEASE',
      media: 'MEDIA',
      event: 'EVENT',
    } as Record<string, string>,
  },

  music: {
    title: 'MUSIC',
    lead: '配信中の楽曲',
    streamingHeading: '配信リンク',
    preparing: '準備中',
    comingSoon: 'COMING SOON',
    /** リリースIDごとの紹介コピー（データ構造は src/data/music.ts） */
    releaseNotes: {
      'mosi-mosi': [
        '初のオリジナル曲。TikTok総再生30億回超のグローバルバイラルヒット。',
        '日本・韓国のTikTok使用楽曲ランキングで同時1位を記録。',
      ],
    } as Record<string, string[]>,
  },

  movie: {
    title: 'MOVIE',
    lead: 'ミュージックビデオ・ムービー',
    comingSoon: '公開準備中',
    watchOnYouTube: 'YouTubeで見る',
  },

  profile: {
    title: 'PROFILE',
    name: '楽音',
    reading: 'ささね / sasane',
    roles: 'シンガー・モデル・インフルエンサー',
    facts: [
      { label: '生年', value: '2007年生まれ' },
      { label: '出身', value: '神奈川県' },
      { label: '活動', value: 'シンガー / モデル / インフルエンサー' },
      { label: 'すきなもの', value: '🍓と🦋' },
    ],
    bio: [
      '2007年生まれ、神奈川県出身。かわいい×Y2K×平成レトロを軸に、歌・モデル・SNSを横断して活動中。',
      '初のオリジナル曲「mosi mosi?」がTikTokでグローバルバイラルヒット。総再生回数は30億回を超え、日本と韓国のTikTok使用楽曲ランキングで同時1位を記録した。',
      '日本と韓国の両方にファンベースを持ち、国境をこえて「かわいい」をアップデートし続けている。',
    ],
    highlightsHeading: 'TOPICS',
    highlights: [
      '「mosi mosi?」TikTok総再生30億回突破',
      '日本・韓国 TikTok使用楽曲ランキング同時1位',
      'Instagramはこちらから → 🦋🍓',
    ],
  },

  /** 画像スロット未投入時のプレースホルダ文言（Placeholder.astro） */
  placeholder: {
    preparingSuffix: '（準備中）',
    statusBar: '▂▄▆█ SASANE MOBILE',
    keyVisual: 'KEY VISUAL',
    comingSoon: 'COMING SOON…',
    jacket: 'JACKET COMING SOON',
    photo: 'PHOTO COMING SOON',
    rec: '● REC',
  },

  links: {
    title: 'LINKS',
    lead: '公式SNS・配信リンク',
    snsHeading: 'OFFICIAL SNS',
    streamingHeading: 'STREAMING',
    preparing: 'ただいま準備中',
  },

  footer: {
    copyright: '© sasane official',
    staging: 'STAGING PREVIEW — 確認用（非公開）',
  },
} as const;
