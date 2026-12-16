const f=x=>x?"yes":"no";globalThis.result=[f(0),f(1)];
console.log(JSON.stringify(globalThis.result, (key, value) => typeof value === "number" ? Object.is(value, -0) ? "-0" : String(value) : value));
