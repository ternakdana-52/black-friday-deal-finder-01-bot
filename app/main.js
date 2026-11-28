// The deal finder app: hash routes, the filter bar, and live re-rendering.
//   #/            the list, with search and filters
//   #/deal/<id>   one deal, with a same-product comparison
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from "./data.js";
import { applyFilters, CATEGORIES, STORES } from "./filters.js";
import { cards, detailPage, listPage, missingPage } from "./views.js";

const app = document.getElementById("app");

const state = { query: "", category: "all", store: "all", minOff: 0, sort: "best" };

function currentDeals() {
  return applyFilters(deals, state);
}

function rerenderResults() {
  const results = document.getElementById("results");
  if (!results) return;
  const shown = currentDeals();
  results.innerHTML = cards(shown, deals);
  const count = document.querySelector(".count");
  if (count) count.innerHTML = `<strong>${shown.length}</strong> of ${deals.length} deals · sorted best first · prices checked 28 Nov 2026`;
}

function wireFilters() {
  const form = document.getElementById("filters");
  if (!form) return;
  form.addEventListener("submit", (e) => e.preventDefault());
  const q = document.getElementById("q");
  q.addEventListener("input", () => {
    state.query = q.value;
    rerenderResults();
  });
  for (const id of ["category", "store", "minOff", "sort"]) {
    document.getElementById(id).addEventListener("change", (e) => {
      state[id] = id === "minOff" ? Number(e.target.value) : e.target.value;
      rerenderResults();
    });
  }
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Deal Beacon`;
    app.innerHTML = found ? detailPage(found, deals) : missingPage();
  } else {
    document.title = "Deal Beacon — Black Friday 2026 deals";
    app.innerHTML = listPage(currentDeals(), state, CATEGORIES, STORES);
    wireFilters();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
