console.log({ ...{ __proto__: null }, a: 1 });
console.log({ a: 1, ...{ __proto__: null }, b: 2 });
console.log({ ...{ ...{ __proto__: null }, a: 1 }, b: 2 });
