// A function called where a statement stands declares its parameters there,
// where each keeps its name and its place in what runs.
const log = [];
function inherits(child, parent) {
	if (typeof parent !== "function" && parent !== null) throw new TypeError("x");
	child.prototype = Object.create(parent && parent.prototype, { own: { value: child } });
	if (parent) log.push(child === parent);
}
function defineProperties(target, props) {
	for (var i = 0; i < props.length; i++) {
		var descriptor = props[i];
		target[i] = descriptor;
	}
}
function defineProperty(object, key, value) {
	if (key in object) {
		Object.defineProperty(object, key, { value: value, enumerable: true });
	} else {
		object[key] = value;
	}
	return object;
}
globalThis.make = function (Component) {
	inherits(Item, Component);
	function Item() {
		this.a = 1;
	}
	defineProperties(Item.prototype, [Component === Object, 2]);
	return Item;
};
globalThis.copy = function (source, target) {
	Object.keys(source).forEach(function (key) {
		defineProperty(target, key, source[key]);
	});
	return target;
};
const Item = globalThis.make(Object);
log.push(Item.prototype[0], Item.prototype[1], new Item().a);
log.push(JSON.stringify(globalThis.copy({ a: 1, b: 2 }, { a: 4 })));
// A parameter nothing reads runs what it is passed.
(function (unread) {})(log.push("ordinary"));
// One taking a name spelled there stays with its function.
(function () {
	function foo(x) {
		log.push("foo", x);
		if (x) bar(x - 1);
	}
	function bar(x) {
		log.push("bar", x);
		if (x) foo(x - 1);
	}
	foo(3);
})();
// The caller of one printing as a value declares what it sets.
(function () {
	const letters = ["a"];
	function find(name) {
		return letters.indexOf(name);
	}
	function twice(index) {
		var doubled = index * 2;
		log.push(doubled);
		return letters[doubled];
	}
	function both(name) {
		return twice(find(name));
	}
	log.push(both("a"));
})();
console.log(log.join());
