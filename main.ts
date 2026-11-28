// 提出用のまとめを作る小さなスクリプト。
// やることは3つだけ。
//   1. このフォルダにある app/（サイト本体）と screenshots/（画面の写真）を
//      出力先へまるごと写す。
//   2. vendor/ にある make.fun の道具で dossier.json を作り、出力先に置く。
//   3. 余計なものは入れない。vendor/ の中身は触らない。
// 出力先はふつう /output。手もとで試すときは MAKEFUN_OUTPUT_DIR で変えられる。
// 例: MAKEFUN_OUTPUT_DIR=out node main.ts
// Node 22、標準の機能だけで動く。

import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// このファイルがある場所を基準にする。どこから実行しても同じ場所を見るため。
const baseDir = path.dirname(fileURLToPath(import.meta.url));
const destDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyIfPresent(name: string): void {
  const from = path.join(baseDir, name);
  const to = path.join(destDir, name);
  if (!fs.existsSync(from)) return;
  fs.mkdirSync(to, { recursive: true });
  fs.cpSync(from, to, { recursive: true });
}

function main(): void {
  fs.mkdirSync(destDir, { recursive: true });

  // サイト本体と画面写真を出力先へ写す。
  copyIfPresent('app');
  copyIfPresent('screenshots');

  // 審査用の上限。審査側の基準と同じ数字を使う。
  const dossier = buildDossier(destDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  });
  fs.writeFileSync(path.join(destDir, 'dossier.json'), dossier);
}

main();
