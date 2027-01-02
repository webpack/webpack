const list = name => {
	console.log("list", name);
	return [name];
};
const run = name => {
	console.log("run", name);
	return 1;
};
const iterable = {
	*[Symbol.iterator]() {
		console.log("iterated");
		yield 1;
	}
};
const pure = (...values) => values.length;

[...iterable, [...list("a"), , run("b")]];
[...iterable, -run("c"), !run("d"), typeof run("e")];
[...iterable, run("f") ? run("g") : 0, (run("h"), run("i"))];
[...iterable, 1, run, { key: 1 }, [,]];
/*#__PURE__*/ pure(...list("j"), /*#__PURE__*/ pure(...list("k"), run("l")));
const kept = [...iterable, -run("m")];
console.log(kept.length);
