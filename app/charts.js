// Statistika Kita — grafik batang murni (tanpa pustaka), digambar sebagai HTML.
export function barChart(rows, valueOf, labelOf, format, colorClass, maxOverride) {
  const max = Math.max(maxOverride || 0, ...rows.map(valueOf), 1);
  return rows.map((r) => {
    const pct = Math.max(1.5, (valueOf(r) / max) * 100);
    return `<div class="bar-row"><span>${labelOf(r)}</span>` +
      `<div class="bar-track"><div class="bar-fill ${colorClass || ""}" style="width:${pct.toFixed(1)}%"></div></div>` +
      `<span class="bar-val">${format(valueOf(r))}</span></div>`;
  }).join("");
}

// Urutkan salinan array berdasarkan kunci; direction 1 naik, -1 turun.
export function sortedCopy(rows, key, direction) {
  return [...rows].sort((a, b) => {
    const x = a[key], y = b[key];
    if (typeof x === "number" && typeof y === "number") return (x - y) * direction;
    return String(x).localeCompare(String(y), "id") * direction;
  });
}
