export function normalizeDecimalPlaces(value) {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) ? Math.min(100, Math.max(0, parsed)) : 2;
}

export function normalizePointCount(value, fallback) {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) ? Math.min(1000, Math.max(3, parsed)) : fallback;
}

export function formatMaterialNumber(value, requestedPlaces = 2) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return "";
  const requested = normalizeDecimalPlaces(requestedPlaces);
  const fixed = numeric.toFixed(requested);
  if (numeric === 0 || Number(fixed) !== 0) return fixed;
  // If fixed rounding would erase a non-zero value, retain at least one
  // meaningful digit (or the requested significant digits, up to JS precision).
  const significant = Math.min(15, Math.max(1, requested));
  const places = Math.max(requested, significant - 1 - Math.floor(Math.log10(Math.abs(numeric))));
  if (places > 100) return numeric.toExponential(significant - 1);
  const result = numeric.toFixed(places);
  return Number(result) !== 0 ? result : numeric.toExponential(significant - 1);
}

// Retain a valid open interval when formatting sensitive material parameters.
export function formatBoundedNumber(value, places, min, max) {
  let digits = normalizeDecimalPlaces(places);
  let result = formatMaterialNumber(value, digits);
  if (!(value > min && value < max)) return result;
  while (!(Number(result) > min && Number(result) < max) && digits < 100)
    result = formatMaterialNumber(value, ++digits);
  return Number(result) > min && Number(result) < max ? result : String(value);
}

// Abaqus requires strictly increasing independent coordinates. Use one
// precision for the whole coordinate column, increasing it only as needed.
export function formatIncreasingColumn(values, requestedPlaces) {
  let places = normalizeDecimalPlaces(requestedPlaces);
  const valid = values.every((value, index) =>
    Number.isFinite(value) && (index === 0 || value > values[index - 1]));
  if (!valid) return values.map(value => formatMaterialNumber(value, places));
  // Use at least the requested significant digits for the smallest non-zero
  // coordinate. Merely keeping coordinates distinct can distort tiny strains.
  const significant = Math.min(15, Math.max(1, places));
  for (const value of values) {
    if (value !== 0)
      places = Math.max(places, significant - 1 - Math.floor(Math.log10(Math.abs(value))));
  }
  for (; places <= 100; places++) {
    const formatted = values.map(value => value.toFixed(places));
    if (formatted.every((value, index) =>
      (values[index] === 0 || Number(value) !== 0) &&
      (index === 0 || Number(value) > Number(formatted[index - 1]))))
      return formatted;
  }
  return values.map(String);
}

// A Python tuple of already formatted values, used by .lib and the same
// formatted columns as .inp. Never round twice.
export function formattedTuple(rows) {
  return `(${rows.map(row => `(${row.join(", ")})`).join(", ")}${rows.length === 1 ? "," : ""})`;
}

export function formatPlasticRows(rows, places) {
  const coordinates = formatIncreasingColumn(rows.map(row => row.strain), places);
  return rows.map((row, index) => [formatMaterialNumber(row.stress, places), coordinates[index]]);
}
