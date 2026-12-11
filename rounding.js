// US nutrition-panel rounding, 21 CFR 101.9(c). range(line, printed) -> [low, high) of true values, or null.
const LINES = {
  calories: { label: 'Calories', unit: 'kcal', steps: [[0, 50, 5], [50, Infinity, 10]], zero: 5 },
  fat: { label: 'Total / saturated / trans fat (g)', unit: 'g', steps: [[0, 5, 0.5], [5, Infinity, 1]], zero: 0.5 },
  cholesterol: { label: 'Cholesterol (mg)', unit: 'mg', steps: [[0, Infinity, 5]], zero: 2 },
  sodium: { label: 'Sodium (mg)', unit: 'mg', steps: [[0, 140, 5], [140, Infinity, 10]], zero: 5 },
  carbs: { label: 'Total carbohydrate / fiber (g)', unit: 'g', steps: [[0, Infinity, 1]], zero: 0.5 },
  sugars: { label: 'Sugars (g)', unit: 'g', steps: [[0, Infinity, 1]], zero: 0.5 },
  protein: { label: 'Protein (g)', unit: 'g', steps: [[0, Infinity, 1]], zero: 0.5 },
};
function range(line, v) {
  const L = LINES[line];
  if (!(v >= 0)) return null;
  if (v === 0) return [0, L.zero];
  let lo = Infinity, hi = -Infinity;
  for (const [a, b, st] of L.steps) {
    if (Math.abs(v / st - Math.round(v / st)) > 1e-9) continue;
    const l = Math.max(v - st / 2, a), h = Math.min(v + st / 2, b);
    if (l < h) { lo = Math.min(lo, l); hi = Math.max(hi, h); }
  }
  if (lo === Infinity) return null;
  if (line === 'cholesterol' && v === 5) lo = 2;
  else lo = Math.max(lo, v === L.steps[0][2] ? L.zero : 0);
  return lo < hi ? [lo, hi] : null;
}
if (typeof module !== 'undefined') module.exports = { LINES, range };
