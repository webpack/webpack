const events = [];
const iterable = {
	[Symbol.asyncIterator]() {
		let value = 0;
		return {
			async next() { events.push("next"); return { value: ++value, done: false }; },
			return() {
				events.push("return");
				return { then(resolve) { events.push("close then"); resolve({ done: true }); } };
			}
		};
	}
};
(async () => {
	try {
		for await (const value of iterable) { events.push("body:" + value); break; }
		events.push("after loop");
	} finally { events.push("finally"); }
	console.log(events.join("|"));
})();
