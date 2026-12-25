// A name only an inner function sets is not `undefined` once that function ran,
// also where the function folds into the one read of its name.
const log = [];
const note = (value) => log.push(String(value));
const run = (callback) => callback();
function outer() {
	const value = (value) => {
		const set = () => value++;
		run(set);
		return value && 2;
	};
	note(value());
	const kept = (kept) => {
		const set = () => {
			kept = 1;
		};
		run(set);
		return kept ? "set" : "unset";
	};
	note(kept());
	const local = function () {
		let local;
		const set = function () {
			local = 3;
		};
		run(set);
		return [local, !local];
	};
	note(local());
	// As minified packages write it.
	var a = function () {
		var a,
			b = function () {
				a = 3;
			};
		b();
		return a;
	};
	note(a());
	const never = (never) => {
		const set = () => {
			never = 1;
		};
		return never ? "set" : "unset";
	};
	note(never());
}
outer();
outer();
console.log(log.join());
