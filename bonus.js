function romanToInt(value) {
  const values = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  let total = 0;

  for (let i = 0; i < value.length; i += 1) {
    const current = values[value[i]];
    const next = values[value[i + 1]] || 0;
    total += current < next ? -current : current;
  }

  return total;
}

module.exports = romanToInt;
