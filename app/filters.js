// Filtering and sorting for the deal list. Pure functions over the deal
// array, so the list, the counts and the detail page all agree.

import { percentOff, saved } from "./format.js";

export const CATEGORIES = ["TVs", "Laptops", "Audio", "Gaming", "Kitchen & Home", "Phones", "Smart home"];

export const STORES = ["Amazon", "Best Buy", "Walmart", "Target", "Dell"];

// state: { query, category, store, minOff, sort }
export function applyFilters(deals, state) {
  const q = state.query.trim().toLowerCase();
  let out = deals.filter(
    (d) =>
      (state.category === "all" || d.category === state.category) &&
      (state.store === "all" || d.store === state.store) &&
      percentOff(d) >= state.minOff &&
      (q === "" || `${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)),
  );
  out = out.slice();
  if (state.sort === "best") {
    out.sort((a, b) => percentOff(b) - percentOff(a) || saved(b) - saved(a));
  } else if (state.sort === "saved") {
    out.sort((a, b) => saved(b) - saved(a) || percentOff(b) - percentOff(a));
  } else if (state.sort === "price-asc") {
    out.sort((a, b) => a.price - b.price);
  } else if (state.sort === "price-desc") {
    out.sort((a, b) => b.price - a.price);
  }
  return out;
}

// Other listings of the same product at another store (same group, other id).
export function sameProduct(deals, deal) {
  return deals.filter((d) => d.group === deal.group && d.id !== deal.id);
}
