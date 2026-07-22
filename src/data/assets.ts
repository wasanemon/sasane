/**
 * 公式素材マッピング — サイト内の画像参照はすべてこのファイルを経由する。
 *
 * ◆ 素材投入手順（スタッフ向け・3ステップ）
 *   1. 画像ファイルを public/assets/official/ に置く（例: keyvisual.jpg）
 *   2. このファイルの該当スロットの file にファイル名を書く（例: file: 'keyvisual.jpg'）
 *   3. 保存すると、そのスロットを使う全ページに自動反映される
 *
 * file が空文字列のスロットは、Y2Kトーンの自前プレースホルダSVGが表示される。
 */

/** プレースホルダの見た目（src/components/Placeholder.astro で描画） */
export type PlaceholderVariant = 'hero' | 'jacket' | 'portrait' | 'video';

export interface AssetSlot {
  /** public/assets/official/ 内のファイル名。空なら未投入としてプレースホルダ表示 */
  file: string;
  /** 代替テキスト */
  alt: string;
  /** 未投入時に表示するプレースホルダの種類 */
  placeholder: PlaceholderVariant;
}

export const OFFICIAL_ASSET_BASE = '/assets/official/';

export const assets = {
  /** TOPページのキービジュアル */
  keyVisual: {
    file: '',
    alt: '楽音（sasane）キービジュアル',
    placeholder: 'hero',
  },
  /** 「mosi mosi?」ジャケット */
  jacketMosiMosi: {
    file: '',
    alt: '「mosi mosi?」ジャケット写真',
    placeholder: 'jacket',
  },
  /** PROFILEページのアーティスト写真 */
  artistPortrait: {
    file: '',
    alt: '楽音（sasane）アーティスト写真',
    placeholder: 'portrait',
  },
} as const satisfies Record<string, AssetSlot>;

export type AssetKey = keyof typeof assets;

/** 投入済みなら公開URL、未投入なら null（プレースホルダ表示の判定に使う） */
export function assetUrl(key: AssetKey): string | null {
  const slot: AssetSlot = assets[key];
  return slot.file ? OFFICIAL_ASSET_BASE + slot.file : null;
}
