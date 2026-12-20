const f=x=>()=>x;const a=f(2),b=f(2);globalThis.result=[a===b,a(),b()];
console.log(JSON.stringify(globalThis.result, (key, value) => typeof value === "number" ? Object.is(value, -0) ? "-0" : String(value) : value));
