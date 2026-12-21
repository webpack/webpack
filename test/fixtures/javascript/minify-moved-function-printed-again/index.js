// A function printed where it stands prints again where it is returned, and
// with it the function moved into it, whose text is read by then.
(function () {
	globalThis.made = create(globalThis.prefix);
	function create(prefix) {
		function make() {
			return `${prefix}!${prefix}`;
		}
		function ensure(values) {
			values[0] = make();
			return values;
		}
		return { ensure };
	}
})();
console.log(JSON.stringify(globalThis.made.ensure([1, 2])));
