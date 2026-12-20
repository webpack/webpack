let later = 4;
let { [7 - later]: first } = { 3: 42 };
later = 2;
console.log(first, later);
let called = 4;
function change() { called = 2; }
change();
let { [7 - called]: afterCall } = { 5: 42 };
console.log(afterCall);
let returned = 4;
let { [7 - returned]: afterRhs } = (() => { returned = 2; return { 5: 42 }; })();
console.log(afterRhs);
let computed = 4;
let { [7 - computed]: afterKey } = { [(computed = 2, 5)]: 42 };
console.log(afterKey);
let spread = 4;
let { [7 - spread]: afterSpread } = { ...{ get a() { spread = 2; return 1; } }, 5: 42 };
console.log(afterSpread);
let accessed = 4;
let { [7 - accessed]: afterGetter } = { get 3() { accessed = 2; return 42; } };
console.log(afterGetter, accessed);
let secondKey = 4;
let { a: initial = (secondKey = 2), [7 - secondKey]: afterDefault } = { 5: 42 };
console.log(initial, afterDefault);
let written = 4;
let { [(written = 2, 7 - written)]: afterWrite } = { 5: 42 };
console.log(afterWrite);
Object.defineProperty(globalThis, "globalKey", {
	configurable: true,
	set: function (value) { console.log("set", value); },
	get: function () { console.log("get"); return 2; }
});
var globalKey = 4;
let { [7 - globalKey]: globalRead } = { 5: 44 };
console.log(globalRead);
let commented = 4;
let { [7 - /* key */ commented]: withComment } = { 3: 42 };
console.log(withComment);
let inherited = 4;
let { [7 - inherited]: throughPrototype } = { __proto__: { 3: 42 } };
console.log(throughPrototype);
