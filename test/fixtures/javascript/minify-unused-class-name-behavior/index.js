var trace = [], subject;
function getObject() { trace.push("read"); return subject; }
var proxy = new Proxy({}, { has: function () { trace.push("has"); return true; } });
for (subject of [0, null, {}, proxy]) {
	try {
		class BrandIn { static #value; static { #value in getObject(); } }
		console.log("in:ok:" + trace.join(","));
	} catch (error) { console.log("in:" + error.name + ":" + trace.join(",")); }
	trace = [];
	try {
		class BrandAccess { static #value; static { getObject().#value; } }
		console.log("access:ok");
	} catch (error) { console.log("access:" + error.name + ":" + trace.join(",")); }
	trace = [];
}
var names = [];
function record() { names.push(this.name); }
class ThroughThis { static { record.call(this); } }
class ThroughSuper extends class { static record() { names.push(this.name); } } {
	static { super.record(); }
}
class ThroughName { static { names.push(ThroughName.name); } }
class ThroughClosure { static { names.push((() => this.name)()); } }
class ThroughEval { static { names.push(eval("ThroughEval.name")); } }
class NestedName { static { function read() { return NestedName.name; } names.push(read()); } }
console.log(names.join(","));
try { class InvalidHeritage extends [void 0][0] {} }
catch (error) { console.log("heritage:" + error.name); }
subject = {};
class FollowedByCall { static #value; static { #value in getObject(); } }
(function () { console.log("after"); })();
