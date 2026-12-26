Object.defineProperty(globalThis, "external", {
 configurable: true,
 get: function read() { return read.caller === null ? -1 : read.caller.length; }
});
function observable(value) { return (() => external)(sideEffect()); }
console.log(observable(1));
