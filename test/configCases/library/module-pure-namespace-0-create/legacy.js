// Computed keys hide the exports, so `export *` copies them at runtime
const values = { fromLegacy: "from-legacy" };
for (const key of Object.keys(values)) exports[key] = values[key];
