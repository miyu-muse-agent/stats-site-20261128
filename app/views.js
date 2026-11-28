// 各ページの HTML を作る。値は data.js から来たものだけを使い、
// 画面に出す前にすべてエスケープする。

import { COUNTRIES, JAPAN_AGE, JAPAN_GDP_HISTORY, JAPAN_POP_HISTORY, SOURCES } from './data.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function countryBySlug(slug) {
  return COUNTRIES.find((c) => c.slug === slug);
}

function byPop(list) {
  return [...list].sort((a, b) => b.pop - a.pop);
}

function byGdp(list) {
  return [...list].sort((a, b) => b.gdp - a.gdp);
}

function byGdpPerCapita(list) {
  return [...list].sort((a, b) => b.gdpPerCapita - a.gdpPerCapita);
}

// 横棒グラフの1行。value は数値、max はグラフの最大値。
function barRow(label, value, max, display, href) {
  const pct = Math.max(2, Math.round((value / max) * 100));
  const name = href
    ? `<a href="#/country/${esc(href)}">${esc(label)}</a>`
    : esc(label);
  return `<div class="bar-row">
  <span class="bar-label">${name}</span>
  <span class="bar-track"><span class="bar-fill" style="width:${pct}%"></span></span>
  <span class="bar-value">${esc(display)}</span>
</div>`;
}

function statCard(title, value, sub) {
  return `<div class="stat-card">
  <div class="stat-title">${esc(title)}</div>
  <div class="stat-value">${esc(value)}</div>
  <div class="stat-sub">${esc(sub)}</div>
</div>`;
}

function sourceLine(text) {
  return `<p class="source">出典：${esc(text)}</p>`;
}

function countryLink(c) {
  return `<a class="country-chip" href="#/country/${esc(c.slug)}">${esc(c.nameJa)}</a>`;
}

export function home() {
  const japan = countryBySlug('japan');
  const ranked = byPop(COUNTRIES);
  const maxPop = ranked[0].pop;
  const gdpRanked = byGdp(COUNTRIES);
  const rows = ranked
    .map(
      (c) =>
        `<tr><td>${ranked.indexOf(c) + 1}</td><td><a href="#/country/${esc(c.slug)}">${esc(c.nameJa)}</a></td><td class="num">${esc(c.popLabel)}</td><td class="num">${esc(c.gdpLabel)}</td><td class="num">${esc(c.life)}歳</td></tr>`,
    )
    .join('');
  return `<h1>くらべる国の統計</h1>
<p class="lead">日本を中心に、世界の国の人口・経済・くらしを、数字と出典つきでくらべるサイトです。数字はすべて公開統計からの引用です。</p>

<section>
<h2>日本、いまの数字</h2>
<div class="stat-grid">
${statCard('人口', japan.popLabel, japan.popYear + '・' + japan.popSource)}
${statCard('名目GDP', japan.gdpLabel, japan.gdpYear + '・' + japan.gdpSource)}
${statCard('1人あたりGDP', japan.gdpPerCapitaLabel, japan.gdpYear + '・IMF')}
${statCard('平均寿命', japan.life + '歳', japan.lifeYear + '・' + japan.lifeSource)}
${statCard('失業率', japan.unemp + '%', japan.unempYear + '・' + japan.unempSource)}
${statCard('出生率', japan.fertility + '（女性1人あたり）', japan.fertilityYear + '・' + japan.fertilitySource)}
</div>
<p>${esc(japan.note)}</p>
<p><a class="button" href="#/country/japan">日本のくわしい数字を見る</a></p>
</section>

<section>
<h2>人口の多い順（このサイトの8か国）</h2>
<div class="chart">
${ranked.map((c) => barRow(c.nameJa, c.pop, maxPop, c.popLabel, c.slug)).join('')}
</div>
${sourceLine('各国の人口の出典は、国ごとのページに書いてあります。')}
</section>

<section>
<h2>8か国の一覧</h2>
<table class="data-table">
<thead><tr><th>順位</th><th>国</th><th>人口</th><th>名目GDP</th><th>平均寿命</th></tr></thead>
<tbody>${rows}</tbody>
</table>
<p class="table-note">順位は人口の多い順。GDPと平均寿命は2023〜2024年の数字です。</p>
</section>

<section>
<h2>ページの案内</h2>
<div class="nav-cards">
<a class="nav-card" href="#/population"><strong>人口のページ</strong><span>日本の人口の移り変わりと年齢構成、世界の人口くらべ</span></a>
<a class="nav-card" href="#/economy"><strong>経済のページ</strong><span>GDPの順位、1人あたりGDP、失業率のくらべ</span></a>
<a class="nav-card" href="#/compare"><strong>2か国くらべ</strong><span>好きな2か国をえらんで、数字を横にならべる</span></a>
<a class="nav-card" href="#/sources"><strong>出典の一覧</strong><span>このサイトの数字がどこから来たか、ぜんぶ書いてあります</span></a>
</div>
</section>

<section>
<h2>国をえらぶ</h2>
<p>${COUNTRIES.map(countryLink).join(' ')}</p>
<p class="fine">GDPの順位：${gdpRanked.map((c, i) => `${i + 1}位 ${esc(c.nameJa)}`).join('、')}（2024年、IMF）。</p>
</section>`;
}

export function population() {
  const ranked = byPop(COUNTRIES);
  const maxPop = ranked[0].pop;
  const maxHist = Math.max(...JAPAN_POP_HISTORY.map((d) => d.pop));
  const fertilityRanked = [...COUNTRIES].sort((a, b) => a.fertility - b.fertility);
  return `<p class="crumb"><a href="#/">&larr; トップにもどる</a></p>
<h1>人口</h1>
<p class="lead">日本の人口は2008年をピークに減り続けています。ここでは日本の人口の移り変わり、年齢の構成、そして世界の国とのくらべを見られます。</p>

<section>
<h2>日本の人口の移り変わり</h2>
<div class="chart">
${JAPAN_POP_HISTORY.map((d) => barRow(`${d.year}年`, d.pop, maxHist, d.label)).join('')}
</div>
${sourceLine('総務省統計局「国勢調査」（1950〜2020年）と「人口推計」（2024年10月1日現在）。2010年の1億2,806万人がいちばん多く、その後は減っています。')}
</section>

<section>
<h2>日本の年齢構成（2024年）</h2>
<div class="chart">
${JAPAN_AGE.map((d) => barRow(d.group, d.share, 100, `${d.share}%・${d.people}`)).join('')}
</div>
${sourceLine('総務省統計局「人口推計」（2024年10月1日現在）。65歳以上が29.2%で、およそ3人に1人が65歳以上です。')}
</section>

<section>
<h2>人口の多い順（8か国）</h2>
<div class="chart">
${ranked.map((c) => barRow(c.nameJa, c.pop, maxPop, `${c.popLabel}（${c.popYear}）`, c.slug)).join('')}
</div>
${sourceLine('インドは国連「世界人口推計 2024年版」、中国は中国国家統計局、そのほかの国は各国の統計局の数字です。くわしくは国ごとのページを見てください。')}
</section>

<section>
<h2>出生率の低い順（8か国）</h2>
<div class="chart">
${fertilityRanked.map((c) => barRow(c.nameJa, c.fertility, 2.1, `${c.fertility}（${c.fertilityYear}）`, c.slug)).join('')}
</div>
<p>人口を保つ目安とされる2.1を、8か国で超えているのはインドだけです。韓国の0.75は世界でもっとも低い水準です。</p>
${sourceLine('各国の統計局と国連の数字。')}
</section>`;
}

export function economy() {
  const gdpRanked = byGdp(COUNTRIES);
  const maxGdp = gdpRanked[0].gdp;
  const pcRanked = byGdpPerCapita(COUNTRIES);
  const maxPc = pcRanked[0].gdpPerCapita;
  const maxHist = Math.max(...JAPAN_GDP_HISTORY.map((d) => d.gdp));
  const unempRanked = [...COUNTRIES].sort((a, b) => a.unemp - b.unemp);
  return `<p class="crumb"><a href="#/">&larr; トップにもどる</a></p>
<h1>経済</h1>
<p class="lead">国の経済の大きさは名目GDPでくらべます。1人あたりGDPは、1人あたりの豊かさの目安になります。</p>

<section>
<h2>名目GDPの大きい順（2024年）</h2>
<div class="chart">
${gdpRanked.map((c) => barRow(c.nameJa, c.gdp, maxGdp, c.gdpLabel, c.slug)).join('')}
</div>
${sourceLine('IMF「世界経済見通し」（2025年10月）。アメリカが29.18兆ドルで世界最大、日本は4.03兆ドルで世界第4位です。')}
</section>

<section>
<h2>1人あたりGDPの高い順（2024年）</h2>
<div class="chart">
${pcRanked.map((c) => barRow(c.nameJa, c.gdpPerCapita, maxPc, c.gdpPerCapitaLabel, c.slug)).join('')}
</div>
${sourceLine('IMF「世界経済見通し」（2025年10月）。アメリカが85,809ドルでいちばん高く、日本は32,481ドルです。')}
</section>

<section>
<h2>日本の名目GDPの移り変わり</h2>
<div class="chart">
${JAPAN_GDP_HISTORY.map((d) => barRow(`${d.year}年`, d.gdp, maxHist, d.label)).join('')}
</div>
${sourceLine('内閣府「国民経済計算」。1990年代からほぼ横ばいが続き、2024年に609兆円となりました。')}
</section>

<section>
<h2>失業率の低い順</h2>
<div class="chart">
${unempRanked.map((c) => barRow(c.nameJa, c.unemp, 10, `${c.unemp}%（${c.unempYear}）`, c.slug)).join('')}
</div>
<p>日本は2.5%と8か国でいちばん低く、フランスの7.4%がいちばん高いです。国の数え方がちがうため、目安として見てください。</p>
${sourceLine('各国の統計局の数字。')}
</section>`;
}

export function compareView(a, b) {
  const options = (selected) =>
    COUNTRIES.map(
      (c) => `<option value="${esc(c.slug)}"${c.slug === selected ? ' selected' : ''}>${esc(c.nameJa)}</option>`,
    ).join('');
  const rows = [
    ['人口', a.popLabel, b.popLabel, `${a.popYear} / ${b.popYear}`],
    ['面積', a.areaLabel, b.areaLabel, '各国の統計'],
    ['名目GDP', `${a.gdpLabel}（${a.gdpYear}）`, `${b.gdpLabel}（${b.gdpYear}）`, 'IMF'],
    ['1人あたりGDP', `${a.gdpPerCapitaLabel}（${a.gdpYear}）`, `${b.gdpPerCapitaLabel}（${b.gdpYear}）`, 'IMF'],
    ['平均寿命', `${a.life}歳（${a.lifeYear}）`, `${b.life}歳（${b.lifeYear}）`, '世界銀行ほか'],
    ['失業率', `${a.unemp}%（${a.unempYear}）`, `${b.unemp}%（${b.unempYear}）`, '各国の統計局'],
    ['出生率', `${a.fertility}（${a.fertilityYear}）`, `${b.fertility}（${b.fertilityYear}）`, '各国の統計局'],
    ['首都', a.capital, b.capital, ''],
    ['通貨', a.currency, b.currency, ''],
  ];
  const body = rows
    .map(
      (r) =>
        `<tr><th>${esc(r[0])}</th><td class="num">${esc(r[1])}</td><td class="num">${esc(r[2])}</td></tr>`,
    )
    .join('');
  return `<p class="crumb"><a href="#/">&larr; トップにもどる</a></p>
<h1>2か国くらべ</h1>
<p class="lead">下の2つから国をえらぶと、数字が横にならびます。</p>
<form id="compare-form" class="compare-form">
<label>国A <select id="compare-a" name="a">${options(a.slug)}</select></label>
<label>国B <select id="compare-b" name="b">${options(b.slug)}</select></label>
<button type="submit">くらべる</button>
</form>
<table class="data-table compare-table">
<thead><tr><th>項目</th><th>${esc(a.nameJa)}</th><th>${esc(b.nameJa)}</th></tr></thead>
<tbody>${body}</tbody>
</table>
<p><a href="#/country/${esc(a.slug)}">${esc(a.nameJa)}のくわしい数字</a> ・ <a href="#/country/${esc(b.slug)}">${esc(b.nameJa)}のくわしい数字</a></p>
${sourceLine('出典は国ごとのページに書いてあります。GDPと1人あたりGDPはIMF「世界経済見通し」（2025年10月）です。')}`;
}

export function country(c) {
  return `<p class="crumb"><a href="#/">&larr; トップにもどる</a> ・ <a href="#/compare">2か国くらべ</a></p>
<h1>${esc(c.nameJa)} <span class="name-en">${esc(c.nameEn)}</span></h1>
<p class="lead">${esc(c.note)}</p>
<div class="stat-grid">
${statCard('人口', c.popLabel, `${c.popYear}・${c.popSource}`)}
${statCard('面積', c.areaLabel, c.areaSource)}
${statCard('名目GDP', c.gdpLabel, `${c.gdpYear}・${c.gdpSource}`)}
${statCard('1人あたりGDP', c.gdpPerCapitaLabel, `${c.gdpYear}・IMF`)}
${statCard('平均寿命', `${c.life}歳`, `${c.lifeYear}・${c.lifeSource}`)}
${statCard('失業率', `${c.unemp}%`, `${c.unempYear}・${c.unempSource}`)}
${statCard('出生率', String(c.fertility), `${c.fertilityYear}・${c.fertilitySource}`)}
${statCard('首都', c.capital, '通貨：' + c.currency)}
</div>

<section>
<h2>ほかの国とくらべる</h2>
<div class="chart">
${barRow('人口', c.pop, 1450.94, c.popLabel)}
${barRow('名目GDP', c.gdp, 29.18, c.gdpLabel)}
${barRow('1人あたりGDP', c.gdpPerCapita, 85809, c.gdpPerCapitaLabel)}
${barRow('平均寿命', c.life, 84, `${c.life}歳`)}
</div>
<p class="table-note">棒の長さは、8か国でいちばん大きい国（人口はインド、GDPと1人あたりGDPはアメリカ、平均寿命は日本）を100とした割合です。</p>
</section>

<section>
<h2>ほかの国を見る</h2>
<p>${COUNTRIES.filter((x) => x.slug !== c.slug).map(countryLink).join(' ')}</p>
</section>`;
}

export function sourcesView() {
  return `<p class="crumb"><a href="#/">&larr; トップにもどる</a></p>
<h1>出典の一覧</h1>
<p class="lead">このサイトの数字は、すべて下の公開統計からの引用です。数字の横にも、年と出典を書いてあります。</p>
<ul class="source-list">
${SOURCES.map((s) => `<li>${esc(s)}</li>`).join('')}
</ul>
<p>数字は2026年11月28日に確認したものです。統計はあとから改定されることがあります。</p>`;
}

export function missing() {
  return `<h1>ページが見つかりません</h1>
<p>その住所のページはありません。<a href="#/">トップにもどる</a></p>`;
}
