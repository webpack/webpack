function evaluate(input) {
	var callback, receiver;
	return (
		!(
			(callback = (receiver = input.target).handler) !== null &&
			callback !== void 0 &&
			callback.call(receiver)
		) || input.fallback
	);
}

console.log(evaluate({ target: {}, fallback: false }), evaluate({ target: { value:true, handler() { return this.value; } }, fallback: false }));
