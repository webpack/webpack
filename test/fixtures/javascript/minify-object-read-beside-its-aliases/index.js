// Each object is read beside an alias of it that goes, so it keeps its name.
const mark = (object, value) => {
	object.value = value;
};
(function () {
	const single = {};
	mark(single, 1);
	const alias = single;
	console.log(alias.value);
})();
(function () {
	var chained = {};
	mark(chained, 1);
	mark(chained, 2);
	const alias = chained;
	(() => {
		const inner = alias;
		console.log(inner.value);
	})();
})();
(function () {
	const twice = [];
	mark(twice, 3);
	mark(twice, 4);
	const first = twice;
	const second = twice;
	console.log(second.value, twice.length);
})();
// Read once but for its alias, it still moves there.
(function () {
	const once = { value: 5 };
	const alias = once;
	console.log(alias);
})();
