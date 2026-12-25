// An `else` after a branch that always returns goes, and so does the next one,
// in the `if` that `else` held.
const log = [];
const push = (value) => log.push(value);
const target = {
	init(value) {
		if (value === 1) {
			{
				return log;
			}
		} else if (value === 2) {
			return value;
		} else if (value) push(value);
	}
};
for (let value = 0; value < 4; value++) {
	console.log(String(target.init(value)), log.join());
}
