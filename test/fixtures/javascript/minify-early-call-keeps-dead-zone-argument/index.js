function logged() {
	try {
		console.log(read());
	} catch (e) {
		console.log(e.name);
	}
	let s = "acyclic label";
	function read() {
		return wrap(s);
	}
	function wrap(v) {
		return "[" + v + "]";
	}
	return read();
}
function assigned() {
	var r;
	try {
		r = read();
	} catch (e) {
		r = e.name;
	}
	let s = "acyclic label";
	function read() {
		return wrap(s);
	}
	function wrap(v) {
		return "[" + v + "]";
	}
	return [r, s];
}
function handed(t) {
	t(read);
	const s = "acyclic label";
	function read() {
		return wrap(s + "!");
	}
	function wrap(v) {
		return "[" + v + "]";
	}
	return s;
}
function after() {
	let s = "acyclic label";
	function read() {
		return wrap(s);
	}
	function wrap(v) {
		return "[" + v + "]";
	}
	return read();
}
function later(parts) {
	parts.forEach(log);
	const sep = "\r\n",
		join = (v) => String(v).replace(/\n/g, sep);
	function log(part) {
		console.log(part);
	}
	function size(header) {
		header += sep + sep;
		return header.length + sep.length;
	}
	return [join(parts[0]), size(parts[0]), size(parts[1])];
}
console.log(logged());
console.log(assigned());
console.log(
	handed(function (f) {
		try {
			console.log(f());
		} catch (e) {
			console.log(e.name);
		}
	})
);
console.log(after());
console.log(later(["a", "bc"]));
