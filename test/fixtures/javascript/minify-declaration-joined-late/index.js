// A name declared bare is set where it is declared, once what stood between
// is gone, and reads as it did.
const make = (ask) => {
	var Failure = class extends Error {};
	var Alias = Failure;
	var limit, Job, Other;
	limit = 5;
	Other = Alias;
	Job = class {
		constructor(value) {
			this.value = value || limit;
		}
		fail() {
			throw new Other(this.value);
		}
	};
	var Last = Job;
	ask(Job, Alias);
	return Last;
};
const Job = make(() => {});
console.log(new Job().value, new Job(2).value);
try {
	new Job(3).fail();
} catch (error) {
	console.log(error.message);
}
const lexical = () => {
	let own;
	own = (() => typeof own)();
	let first, second;
	first = 1;
	second = first + 1;
	let last;
	last = () => last;
	return [own, first, second, last() === last].join();
};
console.log(lexical());
const recursive = (count) => {
	let read;
	for (read = () => read; count > 0; count--);
	return typeof read();
};
console.log(recursive(2));
const counted = () => {
	var total = 1;
	let unread;
	total += 2;
	return total;
};
console.log(counted());
