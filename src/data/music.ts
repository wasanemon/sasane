/**
 * 楽曲データ — MUSICページとTOPの「最新リリース」導線はここを参照する。
 * 新しいリリースを追加するときは releases の先頭に足す（先頭 = 最新）。
 *
 * 曲ごとの紹介コピーは locale ファイル（src/i18n/locales/ja.ts の
 * music.releaseNotes[リリースid]）側に置く。ここは構造データのみ。
 */
import type { AssetKey } from './assets';

export interface StreamingLink {
  /** 表示名（プラットフォーム名） */
  platform: string;
  /** 実URL。空のあいだは「準備中」表示 */
  url: string;
}

export interface Release {
  /** 一意なID（i18n辞書の releaseNotes と対応する） */
  id: string;
  title: string;
  /** 例: 'Digital Single' */
  type: string;
  /** 表示用のリリース時期 */
  releaseLabel: string;
  /** ジャケット画像スロット（src/data/assets.ts のキー） */
  jacket: AssetKey;
  streaming: StreamingLink[];
}

export const releases: Release[] = [
  {
    id: 'mosi-mosi',
    title: 'mosi mosi?',
    type: 'Digital Single',
    releaseLabel: '2026',
    jacket: 'jacketMosiMosi',
    streaming: [
      { platform: 'Spotify', url: '' },
      { platform: 'Apple Music', url: '' },
      { platform: 'YouTube Music', url: '' },
      { platform: 'LINE MUSIC', url: '' },
    ],
  },
];

/** 先頭を最新リリースとして扱う */
export const latestRelease = releases[0];
