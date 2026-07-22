/**
 * 外部リンク集約 — SNS・ストリーミングのURLはすべてここで管理する。
 * url が空文字列のあいだ、LINKSページでは「準備中」表示になる（リンクにならない）。
 * 実URLが決まったら url に記入するだけでリンクが有効化される。
 */

/** アイコンは src/components/deco/Icon.astro の自作SVG（商標ロゴは使用しない） */
export type IconName = 'tiktok' | 'instagram' | 'youtube' | 'streaming';

export interface ExternalLink {
  id: string;
  /** 表示名 */
  platform: string;
  /** アカウント名等の補足（未定なら空でOK・表示されない） */
  handle: string;
  /** 実URL。空なら「準備中」表示 */
  url: string;
  icon: IconName;
}

/** 公式SNS */
export const snsLinks: ExternalLink[] = [
  { id: 'tiktok-main', platform: 'TikTok（MAIN）', handle: '', url: '', icon: 'tiktok' },
  { id: 'tiktok-sub', platform: 'TikTok（SUB）', handle: '', url: '', icon: 'tiktok' },
  { id: 'instagram', platform: 'Instagram', handle: '', url: '', icon: 'instagram' },
  { id: 'youtube', platform: 'YouTube', handle: '', url: '', icon: 'youtube' },
];

/** アーティストページへのストリーミングリンク（LINKSページ用） */
export const streamingLinks: ExternalLink[] = [
  { id: 'spotify', platform: 'Spotify', handle: '', url: '', icon: 'streaming' },
  { id: 'apple-music', platform: 'Apple Music', handle: '', url: '', icon: 'streaming' },
  { id: 'youtube-music', platform: 'YouTube Music', handle: '', url: '', icon: 'streaming' },
  { id: 'line-music', platform: 'LINE MUSIC', handle: '', url: '', icon: 'streaming' },
];
