"use strict";

// A member named `_x` is private by webpack's convention, Rust's field or
// method without `pub`: only the module, the folder, its class is declared in
// may reach it. A method reached from elsewhere is E0624, a field E0616.

const { Store, size } = require("./store/store");
const count = require("./store/count");

module.exports.run = () => {
	/** @type {Mutable<Store>} */
	const store = Store._create();
	store._add(1);
	size(store);
	count(store);
	return store._items.length;
};
