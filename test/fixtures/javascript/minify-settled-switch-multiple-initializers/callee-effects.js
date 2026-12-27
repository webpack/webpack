var events = [];
function callee() {
	events.push("callee");
	return function (value) { events.push("argument:" + value); };
}
var num = (function () { var value = 2; value *= 6; return value; })();
callee()(num);
var receiver = { tag: "receiver", take: function (value) { events.push(this.tag + ":" + value); } };
var value = (function () { var n = 2; n *= 6; return n; })();
receiver.take(value);
var holder = {};
Object.defineProperty(holder, "take", { get: function () { events.push("get"); return function (value) { events.push("got:" + value); }; } });
var other = (function () { var n = 2; n *= 6; return n; })();
holder.take(other);
function pureCallee() { events.push("pure-callee"); return function (value) { return value + 1; }; }
var pure = (function () { var n = 2; n *= 6; return n; })();
pureCallee()(pure);
var getter = { get method() { events.push("pure-getter"); return function (value) { return value + 1; }; } };
var picked = (function () { var n = 2; n *= 6; return n; })();
getter.method(picked);
var methods = { method: function (value) { return value + 1; } };
function key() { events.push("key"); return "method"; }
var computed = (function () { var n = 2; n *= 6; return n; })();
methods[key()](computed);
console.log(events.join(","), "after");
