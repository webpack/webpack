console.log("async", (async function () { return [1]; })() instanceof Promise);
console.log("generator", (function* () { return [2]; })().next().value);
console.log("async-generator", typeof (async function* () { return [3]; })().next);
