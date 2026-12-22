var values = [NaN, 1 / 0, -1 / 0, 1 / -0, 0 / 0];
console.log(values.map(value => Number.isNaN(value) ? "nan" : value === Infinity ? "+inf" : value === -Infinity ? "-inf" : String(value)).join());
