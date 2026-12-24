var calls = [];
function make(name) {
	calls.push(name);
	return name;
}
function wrap(name) {
	return { name: name };
}
(function () {
	const first = make("first");
	const unread = /*#__PURE__*/ wrap("unread");
	console.log(first);
})();
(function () {
	const second = make("second");
	const unread = [1, 2];
	console.log(second);
})();
(function () {
	const third = make("third");
	const kept = make("kept");
	console.log(third);
})();
console.log(calls.join());
