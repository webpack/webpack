var proto = { inherited: true };
var copied = { ...{ __proto__: proto } };
var mixed = { ...{ __proto__: proto, own: 1 } };
var quoted = { ...{ "__proto__": null } };
console.log(
	copied.inherited,
	Object.getPrototypeOf(copied) === Object.prototype,
	mixed.inherited,
	mixed.own,
	Object.keys(quoted).length
);
