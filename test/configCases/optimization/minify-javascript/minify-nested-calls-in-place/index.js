const filled = (function () {
	var tables = {};
	(function () {
		var size = 2;
		for (var i = 0; i < size; i++) tables[i] = i * size;
		tables.size = size;
	})();
	return tables;
})();

const called = [];

const wrapped = (() => {
	const state = { inner: { value: 1 } };
	(() => {
		const inner = state.inner;
		called.push(inner.value, inner);
	})();
	return state;
})();

it("should run a function called in place in another one", () => {
	expect(filled).toEqual({ 0: 0, 1: 2, size: 2 });
	expect(called).toEqual([1, wrapped.inner]);
});
