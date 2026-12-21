globalThis.order = [];
globalThis.track = globalThis.order.push.bind(globalThis.order);
// Nothing reads what these calls return, but the value returned still runs.
globalThis.unread = function () {
	((passed) => {
		return globalThis.track("first");
	})({ passed: 1 });
	((passed) => {
		globalThis.track("before");
		return globalThis.track("after");
	})(function () {});
	const kept = ((passed) => {
		const copy = passed;
		return globalThis.track("kept");
	})({ passed: 1 });
};
console.log(JSON.stringify([globalThis.unread(1), globalThis.order]));
