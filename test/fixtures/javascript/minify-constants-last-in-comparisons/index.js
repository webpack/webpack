const log = [];
const read = (value) => (log.push(typeof value), value);
function walk(node) {
	for (;;) {
		for (; null === node.sibling;) {
			if (null === node.parent || 5 === node.tag) return node.tag;
			node = node.parent;
		}
		node = node.sibling;
		if (5 !== node.tag && 6 !== node.tag && 18 !== node.tag) return -1;
	}
}
function order(a, b) {
	let count = 3;
	while (0 < count--) read(a);
	while (0 > ++count - 2) read(b);
	return [0 < a.x, 1 >= b.x, 0 < read(a).x, "x" === a.y, void 0 === b.y, typeof a.x < "u", typeof b.z === "undefined"];
}
console.log(walk({ tag: 1, sibling: null, parent: { tag: 2, sibling: { tag: 5, sibling: null, parent: null } } }));
console.log(order({ x: 1, y: "x" }, { x: 0 }).join(), log.length);
console.log(typeof notDeclared === "undefined", typeof console !== "undefined");
