// A function called in place printing as an arrow of its `var`s keeps what the
// functions called in place in it run, which stand in its body as statements.
const log = [];
const note = (value) => log.push(JSON.stringify(value));
const next = () => log.length;
function outer() {
	note(
		(function () {
			var made = {};
			(function () {
				var held = next();
				made.first = held;
				made.second = held;
			})();
			return made;
		})()
	);
	note(
		(() => {
			const made = { list: [] };
			(() => {
				const { list } = made;
				for (let i = 0; i < 2; i++) list.push(i + next());
			})();
			return made;
		})()
	);
	note(
		(function () {
			var made = {};
			(function () {
				made.plain = next();
			})();
			return made;
		})()
	);
}
outer();
outer();
console.log(log.join());
