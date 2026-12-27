console.log("parameter", (function (value) { return [value]; })(3));
console.log("default", (function (value = console.log("default-effect")) { return [4]; })());
console.log("actual", (function () { return [5]; })(console.log("argument-effect")));
console.log("named", (function named() { return [6]; })());
console.log("prefix", (function () { console.log("prefix-effect"); return [7]; })());
console.log("hole", (function () { return [,8]; })());
console.log("spread", (function () { return [...[9]]; })());
console.log("regexp", (function () { return [/x/]; })());
console.log("bigint", (function () { return [1n]; })());
console.log("nested", (function () { return [[10]]; })());
console.log("object", (function () { return [{}]; })());
console.log("function", (function () { return [function () {}]; })());
console.log("class", (function () { return [class {}]; })());
console.log("optional", (() => [11])?.());
console.log("arguments", (function () { return [arguments.length]; })());
console.log("eval", (function () { return [eval("12")]; })());
console.log("receiver", (function () { return [13]; })().push(14));
var holder = { get make() { console.log("get-callee"); return function () { return [15]; }; } };
console.log("getter", holder.make());
console.log("sequence", (console.log("callee-effect"), function () { return [16]; })());
var observed = new Proxy({}, { get: function (target, key) { console.log("proxy", key); return function () { return [17]; }; } });
console.log("proxy-result", observed.make());
try { (function () { return [18]; })()(); } catch (error) { console.log("call", error instanceof TypeError, error.message); }
try { new ((function () { return [19]; })())(); } catch (error) { console.log("new", error instanceof TypeError, error.message); }
try { (function () { return [20]; })()`tag`; } catch (error) { console.log("tag", error instanceof TypeError, error.message); }
try { console.log("tdz", (function () { return [later]; })()); let later = 1; } catch (error) { console.log("tdz-error", error instanceof ReferenceError, error.name); }
function product(value) { return value * (function () { return [1]; })(); }
try { console.log(product(1n)); } catch (error) { console.log("product", error instanceof TypeError, error.message); }
try { throw new TypeError("authored array message"); } catch (error) { console.log("authored", error.constructor === TypeError, error.message); }
