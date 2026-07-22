## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## このプロジェクトについて

楽音（sasane）公式サイト。詳細は README.md と DESIGN_DECISIONS.md を参照。

- 色・フォント等は必ず `src/styles/tokens.css` のトークン経由（直書き禁止）
- UI文言は `src/i18n/locales/ja.ts` に集約（ハードコード禁止）
- 画像は `src/data/assets.ts` のスロット + `ImageSlot` コンポーネント経由のみ
- noindex がステージング用に入っている（src/layouts/Base.astro）。公開時まで外さない
