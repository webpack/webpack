function node(type, id, state, key, map) {
	return { type, id, state, key, map };
}
module.exports = (id, values) => node(9, id, undefined, undefined, values);
console.log(Object.keys(module.exports(1, 2)).join(), module.exports(1, 2).key);
console.log("undefined" in { undefined: undefined }, "undefined" in { undefined });
