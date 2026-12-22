const log = [];

(function () {
	// run in the body, `this` and `yield` would be the function's called
	function size(value) {
		if (value.length > 3) {
			for (;;) {
				log.push("long");
				return value;
			}
		}
		for (;;) return "short";
	}
	globalThis.bound = function () {
		const list = [this.text];
		return size(list + "");
	};
	function sizeAgain(value) {
		if (value.length > 3) {
			for (;;) {
				log.push("long");
				return "long";
			}
		}
		for (;;) return "short";
	}
	globalThis.yielded = function* (read) {
		const raw = yield read();
		return sizeAgain(raw + "");
	};
	log.push(bound.call({ text: "a text" }));
	const iterator = yielded(() => "value");
	log.push(iterator.next().value, iterator.next("sent").value);
})();

console.log(log.join());
