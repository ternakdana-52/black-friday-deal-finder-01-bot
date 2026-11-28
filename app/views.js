// HTML for the deal list, the deal detail page and the filter bar.
// Every value is escaped before it goes into the page.

import { checkedShort, percentOff, saved, usd, SIGNAL_LABEL } from "./format.js";
import { sameProduct } from "./filters.js";

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function signalChip(d) {
  return `<span class="signal signal-${d.signal}">${SIGNAL_LABEL[d.signal]}</span>`;
}

export function card(d, others) {
  const compare =
    others && others.length > 0
      ? `<p class="compare">Also at ${escape(others[0].store)} for ${usd(others[0].price)} — this one is ${usd(
          Math.abs(d.price - others[0].price),
        )} ${d.price < others[0].price ? "cheaper" : "more"}. <a href="#/deal/${encodeURIComponent(others[0].id)}">Compare</a></p>`
      : "";
  return `<article class="card">
  <div class="card-top"><span class="category">${escape(d.category)}</span>${signalChip(d)}</div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="store">${escape(d.store)}</p>
  <p class="price">${usd(d.price)} <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd(saved(d))}</p>
  <p class="evidence">${escape(d.evidence)}</p>
  ${compare}
  <p class="checked">Checked ${checkedShort(d.checked)} · ${escape(d.source)}</p>
  <p><a class="buy" href="${escape(d.url)}" rel="noopener">View at ${escape(d.store)} &rarr;</a></p>
</article>`;
}

export function cards(deals, all) {
  if (deals.length === 0) return '<p class="empty">No deal matches. Clear the search or loosen a filter.</p>';
  return `<div class="grid">${deals.map((d) => card(d, sameProduct(all, d))).join("")}</div>`;
}

export function filterBar(state, categories, stores, total, shown) {
  const opt = (value, label, current) =>
    `<option value="${value}"${value === current ? " selected" : ""}>${label}</option>`;
  return `<form class="filters" id="filters">
  <label>Search <input type="search" id="q" value="${escape(state.query)}" placeholder="TV, AirPods, Dyson&hellip;"></label>
  <label>Category <select id="category">${opt("all", "All categories", state.category)}${categories
    .map((c) => opt(c, c, state.category))
    .join("")}</select></label>
  <label>Store <select id="store">${opt("all", "All stores", state.store)}${stores
    .map((s) => opt(s, s, state.store))
    .join("")}</select></label>
  <label>Discount <select id="minOff">${opt(0, "Any discount", state.minOff)}${[30, 40, 50, 60]
    .map((n) => opt(n, `${n}% off or more`, state.minOff))
    .join("")}</select></label>
  <label>Sort <select id="sort">${opt("best", "Best deal first", state.sort)}${opt("saved", "Most dollars saved", state.sort)}${opt(
    "price-asc",
    "Price: low to high",
    state.sort,
  )}${opt("price-desc", "Price: high to low", state.sort)}</select></label>
</form>
<p class="count"><strong>${shown}</strong> of ${total} deals · sorted best first · prices checked 28 Nov 2026</p>`;
}

export function listPage(deals, state, categories, stores) {
  return `<h1>Black Friday 2026 deals</h1>
<p class="lede">Every price on this page was read at the store named, on 28 November 2026, and each deal carries an honest verdict: a new low, a strong deal, or a routine sale.</p>
${filterBar(state, categories, stores, deals.length, deals.length)}
<div id="results">${cards(deals, deals)}</div>`;
}

export function detailPage(deal, all) {
  const others = sameProduct(all, deal);
  const compare =
    others.length > 0
      ? `<h2>Same product, other store</h2>
<table class="compare-table">
<thead><tr><th>Store</th><th>Price</th><th>Usual</th><th>Off</th><th></th></tr></thead>
<tbody>
<tr class="here"><td>${escape(deal.store)}</td><td>${usd(deal.price)}</td><td>${usd(deal.was)}</td><td>${percentOff(deal)}%</td><td>This page</td></tr>
${others
  .map(
    (o) =>
      `<tr><td>${escape(o.store)}</td><td>${usd(o.price)}</td><td>${usd(o.was)}</td><td>${percentOff(o)}%</td><td><a href="#/deal/${encodeURIComponent(o.id)}">View</a></td></tr>`,
  )
  .join("")}
</tbody></table>`
      : "";
  return `<p><a href="#/">&larr; All deals</a></p>
<h1>${escape(deal.title)}</h1>
<div class="detail">
<p>${signalChip(deal)} <span class="category">${escape(deal.category)}</span></p>
<p class="price big">${usd(deal.price)} <s>${usd(deal.was)}</s> <span class="off">${percentOff(deal)}% off</span></p>
<p class="save">You save ${usd(saved(deal))} off the usual price.</p>
<dl>
<dt>Store</dt><dd>${escape(deal.store)}</dd>
<dt>Why this verdict</dt><dd>${escape(deal.evidence)}</dd>
<dt>Price checked</dt><dd>${checkedShort(deal.checked)}</dd>
<dt>Read in</dt><dd>${escape(deal.source)}</dd>
</dl>
<p><a class="buy" href="${escape(deal.url)}" rel="noopener">View at ${escape(deal.store)} &rarr;</a></p>
<p class="note">Prices move during Black Friday weekend — check the price at checkout before you pay.</p>
${compare}
</div>`;
}

export function missingPage() {
  return `<h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
