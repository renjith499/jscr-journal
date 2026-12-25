import { normalizeDecimalPlaces, normalizePointCount, formatMaterialNumber, formatBoundedNumber, formatIncreasingColumn } from "../material-models/number-format.js";

export const defaults = {
  name: "CDP_40MPa",
  decimalPlaces: 2,
  compressionPoints: 28,
  tensionPoints: 22,
  fc: 40,
  E: 35220,
  nu: 0.2,
  density: 2400,
  ft: 3.5,
  Gf: 0.12,
  peak: 0.0022,
  ultimate: 0.008,
  dc: 0.72,
  dilation: 36,
  eccentricity: 0.1,
  fb0fc0: 1.16,
  k: 0.6667,
  viscosity: 0.0001,
};
export const estimates = (fc) => ({
  E: Math.round(22000 * Math.pow(fc / 10, 0.3)),
  ft: +(
    fc <= 50 ? 0.3 * Math.pow(fc, 2 / 3) : 2.12 * Math.log(1 + fc / 10)
  ).toFixed(3),
  Gf: +(0.073 * Math.pow(fc / 10, 0.18)).toFixed(3),
});
function safe(candidate, oldD, x, s, E, oldP) {
  const a = x - oldP - 1e-10,
    e = s / E,
    max = a <= 0 ? 0 : a / (a + e),
    d = Math.max(oldD, Math.min(candidate, 0.985, max * 0.995));
  return { d, p: x - (d / Math.max(1e-12, 1 - d)) * e };
}
export function generate(i) {
  const warnings = [],
    n = (i.E * i.peak) / Math.max(1e-9, i.E * i.peak - i.fc),
    stressAt = (e) => {
      const r = e / i.peak;
      return (i.fc * n * r) / Math.max(1e-12, n - 1 + Math.pow(r, n));
    };
  let lo = 0,
    hi = i.peak;
  for (let q = 0; q < 60; q++) {
    const m = (lo + hi) / 2;
    if (stressAt(m) < 0.4 * i.fc) lo = m;
    else hi = m;
  }
  const ey = (lo + hi) / 2,
    yieldStress = 0.4 * i.fc,
    yieldInelasticStrain = ey - yieldStress / i.E,
    compression = [];
  let od = 0,
    op = 0;
  const compressionPoints = normalizePointCount(i.compressionPoints, defaults.compressionPoints);
  // Preserve the original 28-point sampling exactly. For custom counts,
  // include the actual peak explicitly so the minimum three points still
  // represent first yield, peak strength, and ultimate strain.
  const splitAtPeak = compressionPoints !== defaults.compressionPoints &&
    ey < i.peak && i.peak < i.ultimate;
  const prePeakSteps = splitAtPeak
    ? Math.max(1, Math.min(compressionPoints - 2,
        Math.round((compressionPoints - 1) * (i.peak - ey) / (i.ultimate - ey))))
    : 0;
  const compressionStrain = q => !splitAtPeak
    ? ey + ((i.ultimate - ey) * q) / (compressionPoints - 1)
    : q <= prePeakSteps
      ? ey + ((i.peak - ey) * q) / prePeakSteps
      : i.peak + ((i.ultimate - i.peak) * (q - prePeakSteps)) /
          (compressionPoints - 1 - prePeakSteps);
  for (let q = 0; q < compressionPoints; q++) {
    const e = compressionStrain(q),
      s = q ? stressAt(e) : yieldStress,
      // Abaqus defines the first compression-hardening row as the onset of
      // inelastic behavior and requires its crushing/inelastic strain to be
      // exactly zero. Rebase every subsequent coordinate to that yield row.
      x = q === 0 ? 0 : Math.max(0, e - s / i.E - yieldInelasticStrain),
      post = Math.max(0, (e - i.peak) / Math.max(1e-12, i.ultimate - i.peak)),
      z = safe(i.dc * Math.pow(post, 0.8), od, x, s, i.E, op);
    compression.push({ x, stress: s, damage: z.d, plastic: z.p });
    od = z.d;
    op = z.p;
  }
  const tension = [],
    w0 = i.Gf / i.ft,
    wf = -Math.log(0.01) * w0;
  od = 0;
  op = 0;
  const tensionPoints = normalizePointCount(i.tensionPoints, defaults.tensionPoints);
  for (let q = 0; q < tensionPoints; q++) {
    const x = (wf * q) / (tensionPoints - 1),
      s = i.ft * Math.exp(-x / w0),
      z = safe((0.9 * x) / wf, od, x / 25, s, i.E, op);
    tension.push({ x, stress: s, damage: z.d, plastic: z.p });
    od = z.d;
    op = z.p;
  }
  const check = (a, label) =>
    a.forEach((p, q) => {
      if (q && p.x <= a[q - 1].x)
        warnings.push(`${label} coordinates are not increasing.`);
      if (p.plastic < 0 || (q && p.plastic < a[q - 1].plastic - 1e-9))
        warnings.push(`${label} plastic strain is invalid.`);
    });
  check(compression, "Compression");
  check(tension, "Tension");
  if (compression[0].x !== 0)
    warnings.push("Compression first-yield strain must be zero.");
  if (compression[0].damage !== 0)
    warnings.push("Compression first-yield damage must be zero.");
  if (i.ultimate <= i.peak)
    warnings.push("Ultimate strain must exceed peak strain.");
  const places = normalizeDecimalPlaces(i.decimalPlaces ?? 12);
  const fmt = value => formatMaterialNumber(value, places);
  const E = fmt(i.E);
  const exportData = {
    density: fmt(i.density * 1e-12),
    E,
    nu: formatBoundedNumber(i.nu, places, 0, 0.5),
    flow: [fmt(i.dilation), fmt(i.eccentricity), fmt(i.fb0fc0),
      formatBoundedNumber(i.k, places, 0.5, 1), fmt(i.viscosity)],
    compression: formatDamageTables(compression, Number(E), places, 1, i.E),
    tension: formatDamageTables(tension, Number(E), places, 25, i.E),
  };
  const rows = (rows) => rows.map(row => row.join(", ")).join("\n");
  const text = `** JSCR CDP Studio | N, mm, MPa, tonne\n*Material, name=${i.name.replace(/[^a-zA-Z0-9_-]/g, "_")}\n*Density\n${exportData.density}\n*Elastic\n${exportData.E}, ${exportData.nu}\n*Concrete Damaged Plasticity\n${exportData.flow.join(", ")}\n*Concrete Compression Hardening\n${rows(exportData.compression.stress)}\n*Concrete Compression Damage\n${rows(exportData.compression.damage)}\n*Concrete Tension Stiffening, type=DISPLACEMENT\n${rows(exportData.tension.stress)}\n*Concrete Tension Damage, type=DISPLACEMENT\n${rows(exportData.tension.damage)}\n`;
  if (!exportData.compression.valid || !exportData.tension.valid)
    warnings.push("Review the exported damage and plastic strain coordinates; the requested input may not produce a valid table.");
  return { compression, tension, exportData, warnings: [...new Set(warnings)], text };
}


// Lower display precision must not invalidate an otherwise valid damage
// table. Increase digits if the rounded independent coordinate, stress or
// damage would reverse a plastic-strain increment.
function formatDamageTables(points, E, requestedPlaces, length, originalE) {
  function check(rows, modulus) {
    if (!(modulus > 0)) return false;
    let previousX = -Infinity, previousDamage = -Infinity, previousPlastic = -Infinity;
    for (const [stress, damage, x] of rows) {
      if (![stress, damage, x].every(Number.isFinite) || stress < 0 ||
          x <= previousX || damage < 0 || damage >= 1 || damage < previousDamage) return false;
      const plastic = x / length - (damage / (1 - damage)) * stress / modulus;
      if (plastic < -1e-12 || plastic < previousPlastic - 1e-9) return false;
      previousX = x;
      previousDamage = damage;
      previousPlastic = plastic;
    }
    return true;
  }
  const raw = points.map(p => [p.stress, p.damage, p.x]);
  const originallyValid = check(raw, originalE);
  const make = (places) => {
    const coordinates = formatIncreasingColumn(points.map(p => p.x), places);
    const stress = points.map((p, n) => [formatMaterialNumber(p.stress, places), coordinates[n]]);
    const damage = points.map((p, n) => [formatBoundedNumber(p.damage, places, 0, 1), coordinates[n]]);
    const valid = check(stress.map((row, n) => [Number(row[0]), Number(damage[n][0]), Number(row[1])]), E);
    return { stress, damage, valid };
  };
  let result = make(requestedPlaces);
  if (!originallyValid) return result;
  for (let places = requestedPlaces + 1; !result.valid && places <= 16; places++)
    result = make(places);
  if (!result.valid) {
    // If rounding the modulus also contributes to the failure, warn rather
    // than claiming the export passed the model checks.
    result = { stress: raw.map(([stress, , x]) => [String(stress), String(x)]),
      damage: raw.map(([, damage, x]) => [String(damage), String(x)]), valid: check(raw, E) };
  }
  return result;
}
