// Which side a constant stands on is the one gzip codes smallest: first where
// `null===` repeats, and never a name moved out of a call, a regexp or `new`.
const log = [];
const walk = (node) => {
	for (; node.sibling === null; ) {
		if (node.return === null) return "top";
		node = node.return;
	}
	if (node.child === null || node.sibling.child === null) return "leaf";
	return node.tag !== 5 && node.tag !== 6 ? node.tag === 18 : node.tag < 6;
};
log.push(walk({ sibling: null, return: null }));
log.push(walk({ sibling: { child: null }, child: {} }));
log.push(walk({ sibling: { child: {} }, child: {}, tag: 18 }));
log.push(walk({ sibling: { child: {} }, child: {}, tag: 5 }));
const kinds = (value, find) => [
	typeof value === "string",
	typeof value.at === "function",
	typeof find("a)") === "undefined",
	find("a\"b'") === null,
	/[)"]/.exec(value) === null,
	new Date(0).getTime() === 0,
	`${value}` === "text",
	value?.length === 4
];
log.push(kinds("text", (key) => (key === "a)" ? undefined : null)).join());
module.exports = log;
