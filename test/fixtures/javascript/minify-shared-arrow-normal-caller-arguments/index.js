function f(x){touch();return x}function touch(){touch.caller.arguments[0]=9}globalThis.result=[f(2),f(2)];
console.log(JSON.stringify(globalThis.result, (key, value) => typeof value === "number" ? Object.is(value, -0) ? "-0" : String(value) : value));
