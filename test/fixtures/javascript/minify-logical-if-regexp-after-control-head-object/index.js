globalThis.run = function (flag, register, fallback, loop, text, numerator, denominator) {
	if (flag)
		register(() => {
			while (loop) /a?/.test(text);
		}) || fallback({ value: numerator / denominator });
};

function check(flag, handled) {
	const calls = [];
	globalThis.run(
		flag,
		() => {
			calls.push("register");
			return handled;
		},
		(value) => calls.push(value),
		false,
		"",
		8,
		2
	);
	console.log(JSON.stringify(calls));
}

check(false, false);
check(true, false);
check(true, true);
