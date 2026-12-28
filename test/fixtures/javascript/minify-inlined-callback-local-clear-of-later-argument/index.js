globalThis.run = (value, other) => {
	const local = value ? value : 5;
	helper([local, value].join(), local, [value, other], (joined) => {
		const inner = [joined, other ? other : 1].join();
		return local + inner;
	});
};

function helper(first, second, third, callback) {
	callback(first ? second : 5);
	for (const item of [1, 2]) console.log(third.join(), item);
}

globalThis.run(1, 3);
