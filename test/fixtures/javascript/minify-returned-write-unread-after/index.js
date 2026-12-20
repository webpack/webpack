var log = [];
function make(value) {
	log.push(value);
	return value * 2;
}
function describe(node) {
	switch (node.tag) {
		case 1:
			return (node = make(node.tag)), node;
		default:
			return "";
	}
}
function chosen(node, other) {
	if (node.x) return (other = make(1)), other;
	return node;
}
function keptForClosure(node) {
	if (node.x) return (node = make(1)), node;
	return function () {
		return node;
	};
}
function keptForFinally(node) {
	try {
		if (node.x) return (node = make(1)), node;
		return node;
	} finally {
		log.push(node);
	}
}
console.log(describe({ tag: 1 }), chosen({ x: 1 }), typeof keptForClosure({ x: 1 }), keptForFinally({ x: 1 }), log.join());
