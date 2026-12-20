const f=x=>1/x;globalThis.result=[f(-0),f(-0)];
console.log(JSON.stringify(globalThis.result, (key, value) => typeof value === "number" ? Object.is(value, -0) ? "-0" : String(value) : value));
