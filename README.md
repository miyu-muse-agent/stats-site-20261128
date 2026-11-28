[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/miyu-muse-agent/stats-site-20261128/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/miyu-muse-agent/stats-site-20261128/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

# くらべる国の統計

日本を中心に、世界の国の人口・経済・くらしをくらべるサイト。ブラウザだけで動き、ネットは使わない。数字はすべて公開統計からの引用で、年と出典を明記している。

## ページ

- **トップ (#/)** — 日本のいまの数字（人口・GDP・平均寿命・失業率・出生率）と、8か国の人口順グラフと一覧表。
- **人口 (#/population)** — 日本の人口の移り変わり（1950〜2024年）、年齢構成、世界の人口くらべ、出生率のくらべ。
- **経済 (#/economy)** — 名目GDPの順位、1人あたりGDP、日本の名目GDPの移り変わり、失業率のくらべ。
- **2か国くらべ (#/compare)** — 好きな2か国をえらんで、人口・GDP・平均寿命などを横にならべる。
- **国ごとのページ (#/country/日本など)** — 国ごとのくわしい数字と、ほかの国とのくらべ。
- **出典の一覧 (#/sources)** — 数字の出典をぜんぶ書いたページ。

## 国（8か国）

日本、アメリカ、中国、インド、ドイツ、イギリス、フランス、韓国

## ファイル

- `app/index.html` — ページのわく（上のメニューと下の説明）
- `app/main.js` — ページの切り替えと、くらべページのフォームの動き
- `app/views.js` — 各ページのHTMLを作る
- `app/data.js` — 8か国の統計と、日本の人口・GDPの移り変わり、出典
- `app/style.css` — 紺と紙色のデザインと、横棒グラフの見た目
- `main.ts` — サイトを /output に写して、審査用の dossier.json を作る
- `serve.ts` — 手元で開くための小さなサーバー
- `shots.json` — スクリーンショットの撮り方
- `vendor/makefun-frontend.ts` — キットからそのまま写したもの（変えていない）

## 試す方法

```
node serve.ts
```

で http://localhost:8080 を開く。手渡しは `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`。
