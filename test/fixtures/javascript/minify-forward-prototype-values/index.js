"use strict";
function install(target, methods) {
	for (const method of methods) {
		target[method.key] = method.value;
	}
}
function define(Type, methods, statics) {
	if (methods) install(Type.prototype, methods);
	if (statics) install(Type, statics);
	return Type;
}
const Item = (function() {
	function Item() {}
	define(Item, [{ key: "read", value: function() { return 42; } }]);
	return Item;
})();
console.log(new Item().read());
install(Item, [{ key: "label", value: "item" }]);
console.log(Item.label);
