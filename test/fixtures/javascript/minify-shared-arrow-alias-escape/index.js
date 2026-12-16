const f=x=>x+1;globalThis.g=f;globalThis.result=[f(2),f(2),g(9)];
console.log(JSON.stringify(globalThis.result, (key, value) => typeof value === "number" ? Object.is(value, -0) ? "-0" : String(value) : value));
