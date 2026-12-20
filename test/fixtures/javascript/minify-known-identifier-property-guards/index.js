var object = { a: 1, b: 2 };
function lookup(key) {
	return object[key];
}
console.log(lookup("a"), lookup("b"));
function changed(key) {
	key = "b";
	return object[key];
}
console.log(changed("a"));
function coerced(key) {
	return object[key];
}
console.log(coerced({ toString() { console.log("key"); return "a"; } }));
try {
	let value = object[key];
	let key = "a";
	console.log(value, key);
} catch (error) {
	console.log(error.name);
}
var mutable = { a: 4 };
function update(key) {
	console.log(mutable[key]++);
	console.log(delete mutable[key]);
	return mutable[key];
}
console.log(update("a"));
var accessor = { get a() { console.log("get"); return 5; } };
function get(key) {
	return accessor[key];
}
console.log(get("a"));
var inherited = {};
function missing(key) {
	return inherited[key];
}
Object.prototype.a = "inherited";
console.log(missing("a"));
delete Object.prototype.a;

(function () {
	try {
		console.log(early("a"));
	} catch (error) {
		console.log(error.name);
	}
	var future = { a: 6 };
	function early(key) {
		return future[key];
	}
	console.log(early("a"));
})();
