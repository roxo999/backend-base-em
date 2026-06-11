function parseNumber(value) {
  if (value === undefined || value === null || value === '') return null;
  if (typeof value === 'number') return value;
  const sanitized = value.toString().replace(',', '.').trim();
  const parsed = parseFloat(sanitized);
  return isNaN(parsed) ? null : parsed;
}
module.exports = parseNumber;
