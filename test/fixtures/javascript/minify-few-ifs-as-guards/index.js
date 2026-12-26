const log = [];
const call = (value) => (log.push(value), value);
function defaulted(name, noMinify) {
	let path = `${name}/a`;
	if (!noMinify) {
		path += "-min";
	}
	path += ".js";
	return path;
}
function skips(map, key) {
	for (const name in map) {
		if (name === key) continue;
		if (map[name] && key) call(name);
		else if (key !== undefined) call(key);
	}
}
function either(first, second) {
	(first || second === 2) && call("either");
	return second;
}
function unread(test) {
	if (test) var result = call(test);
}
console.log(defaulted("x"), defaulted("x", 1));
skips({ a: 1, b: 0, c: 1 }, "a");
skips({ a: 1 });
either(0, 2);
either(0, 1);
either(1, 1);
unread(0);
unread(3);
console.log(log.join());
