# 楽音（sasane）OFFICIAL SITE — ステージング

シンガー・モデル「楽音（ささね / sasane）」の公式サイト。
Astro（静的ビルド）+ Tailwind CSS。SSR・DBなし。

> **⚠️ 現在はマネージャー確認用のステージング版です。**
> 全ページに `noindex` が入っています（外し方は下記「公開時にやること」）。

## 手元でサイトを見る（はじめての人向け）

エンジニアでなくても、次の3つで手元のブラウザで閲覧できます。

1. **Node.js を入れる**（version 22.12 以上）
   → [nodejs.org](https://nodejs.org/ja) から「LTS」をダウンロードしてインストール
   （入っているか確認するには、ターミナルで `node -v`）
2. **このリポジトリを取得して、フォルダに入る**

   ```bash
   git clone https://github.com/wasanemon/sasane.git
   cd sasane
   ```

   （git がなければ GitHub の緑の「Code」ボタン →「Download ZIP」で展開してもOK）
3. **必要なものを入れて、起動する**

   ```bash
   npm install
   npm run dev
   ```

   ブラウザで **http://localhost:4321** を開くとサイトが表示されます。
   最初に「sasane からの着信画面」が出るのは仕様です（応答するとトップへ）。

- 見終わったら `npx astro dev stop` でサーバーを停止できます
- うまくいかないときは、`node -v` が 22.12 以上か確認 → `npm install` からやり直し

## 開発コマンド一覧

```bash
npm install      # 初回のみ: 依存パッケージの取得
npm run dev      # 開発サーバー http://localhost:4321
npm run build    # 静的ビルド（dist/ に出力）
npm run preview  # ビルド結果の確認
```

## 公式素材の投入手順（3ステップ）

1. 画像ファイルを `public/assets/official/` に置く（例: `keyvisual.jpg`）
2. `src/data/assets.ts` の該当スロットの `file` にファイル名を書く
   （例: `keyVisual: { file: 'keyvisual.jpg', ... }`）
3. 保存する — そのスロットを使う全ページに自動反映される

スロット一覧（現在）: `keyVisual`（TOP）/ `jacketMosiMosi`（ジャケット）/ `artistPortrait`（PROFILE）。
`file` が空のあいだは Y2K トーンのプレースホルダが表示されます。

## NEWS の更新方法（非エンジニア向け）

`src/content/news/` に Markdown ファイルを1つ追加するだけです。

```markdown
---
title: 記事タイトル
date: 2026-08-01
category: info   # info / release / media / event のどれか
---

本文をここに書きます。
```

- ファイル名例: `2026-08-01-live-info.md`（URLの一部になります）
- 日付の新しい順に自動で並びます。既存の3記事はサンプルなので公開前に削除・差し替えを

## 動画・リンクの差し替え

- **YouTube動画**: `src/data/videos.ts` の `youtubeId` に動画IDを記入
- **SNS・ストリーミングURL**: `src/data/links.ts` の `url` に記入（空欄のあいだは「準備中」表示）
- **曲ごとの配信リンク**: `src/data/music.ts` の `streaming[].url` に記入

## 公開時にやること

1. **noindex を外す**: [src/layouts/Base.astro](src/layouts/Base.astro) の
   `<meta name="robots" content="noindex, nofollow" />` の1行（「★ ステージング用」コメント付き）を削除する。
   全ページがこのレイアウトを使っているため、ここ1箇所だけで全ページに効きます。
2. サンプルNEWS記事（`※ これはステージング確認用…` と書かれたもの）を差し替える
3. フッターの「STAGING PREVIEW」表記を外す（`src/i18n/locales/ja.ts` の `footer.staging` を空文字に）

## デザイン・文言の変更場所

| 変えたいもの | 場所 |
| --- | --- |
| 配色・フォント・角丸・影 | `src/styles/tokens.css`（ここだけで全体が変わる） |
| サイト上の文言すべて | `src/i18n/locales/ja.ts` |
| 韓国語・英語の追加 | `src/i18n/index.ts` のコメント参照（辞書追加+設定2行） |

## デプロイ（想定）

`npm run build` の `dist/` を任意の静的ホスティング（Cloudflare Pages / Netlify / Vercel 等）に
そのまま配置。サーバー処理は不要です。
