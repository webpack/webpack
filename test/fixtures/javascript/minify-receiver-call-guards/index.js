var node = {
	get parent() {
		console.log("read");
		return { remove() { console.log(arguments[0] === node); } };
	}
};
if (node && node.parent) node.parent.remove(node);
if (node.before) node.before(node);
if (node.first) node.first.detach(node);
if (node.last) node.last.detach(node);
if (node.parent) node.parent.remove(node);
if (node.after) node.after(node);
