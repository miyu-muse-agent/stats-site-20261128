// ページの切り替え（ハッシュルート）と、くらべページのフォームの動き。
//
//   #/                 トップ
//   #/population       人口のページ
//   #/economy          経済のページ
//   #/compare          2か国くらべ
//   #/country/<slug>   国ごとのページ
//   #/sources          出典の一覧
//
// window.__shotReady は描画が終わった合図。スクリーンショットを撮る
// スクリプトが、撮ってよいタイミングを知るために使う。

import { COUNTRIES } from './data.js';
import { compareView, country, countryBySlug, economy, home, missing, population, sourcesView } from './views.js';

const app = document.getElementById('app');
let compareA = 'japan';
let compareB = 'usa';

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const countryMatch = hash.match(/^#\/country\/([^/?]+)/);
  let title = 'くらべる国の統計';
  if (countryMatch) {
    const found = countryBySlug(decodeURIComponent(countryMatch[1]));
    if (found) {
      title = `${found.nameJa}の統計 | くらべる国の統計`;
      app.innerHTML = country(found);
    } else {
      app.innerHTML = missing();
    }
  } else if (hash.startsWith('#/population')) {
    title = '人口 | くらべる国の統計';
    app.innerHTML = population();
  } else if (hash.startsWith('#/economy')) {
    title = '経済 | くらべる国の統計';
    app.innerHTML = economy();
  } else if (hash.startsWith('#/compare')) {
    title = '2か国くらべ | くらべる国の統計';
    const a = countryBySlug(compareA) || COUNTRIES[0];
    const b = countryBySlug(compareB) || COUNTRIES[1];
    app.innerHTML = compareView(a, b);
    const form = document.getElementById('compare-form');
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      compareA = document.getElementById('compare-a').value;
      compareB = document.getElementById('compare-b').value;
      render();
    });
  } else if (hash.startsWith('#/sources')) {
    title = '出典の一覧 | くらべる国の統計';
    app.innerHTML = sourcesView();
  } else if (hash === '#/' || hash === '') {
    app.innerHTML = home();
  } else {
    app.innerHTML = missing();
  }
  document.title = title;
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
