// Small formatting helpers: money, discount math and check times.
// Every deal price on the site goes through these, so a discount shown
// always matches the two prices it comes from.

export const usd = (n) =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const usdShort = (n) =>
  "$" + n.toLocaleString("en-US", { maximumFractionDigits: n % 1 === 0 ? 0 : 2 });

export const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);

export const saved = (d) => d.was - d.price;

// "28 Nov 2026, 10:00 UTC" — short, and the same for every deal.
export const checkedShort = (iso) => {
  const dt = new Date(iso);
  return (
    dt.toLocaleString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "UTC",
    }) + " UTC"
  );
};

export const SIGNAL_LABEL = {
  "new-low": "NEW LOW",
  strong: "STRONG DEAL",
  routine: "ROUTINE SALE",
};
