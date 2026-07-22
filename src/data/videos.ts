/**
 * MOVIEページの動画リスト — YouTubeの動画IDはここで差し替える。
 *
 * youtubeId には動画URLの `v=` 以降のID（例: dQw4w9WgXcQ）だけを書く。
 * 空文字列のあいだは「公開準備中」のプレースホルダ枠が表示される。
 */
export interface Video {
  /** YouTube動画ID（URLではなくIDのみ） */
  youtubeId: string;
  /** 表示タイトル */
  title: string;
}

export const videos: Video[] = [
  { youtubeId: '', title: 'mosi mosi? — Official Music Video' },
  { youtubeId: '', title: 'mosi mosi? — Dance Ver.' },
];
