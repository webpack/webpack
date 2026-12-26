// A block's function is what reads in the block name, though a catch parameter
// spells it too; and a parameter a dropped `var` redeclares keeps its new name
// apart from those the catch body declares.
const log = [];
const note = (...values) => {
	log.push(values.join("+"));
};
function called() {
	try {
		throw 1;
	} catch (item) {
		{
			function item() {
				return 2;
			}
			note(typeof item, item(), item());
		}
		note(item);
	}
}
function pattern() {
	try {
		throw { item: 3 };
	} catch ({ item }) {
		const { first, ...others } = { first: 4, second: 5 };
		for (var key in others) note(key, item);
	}
	var item;
}
function closure() {
	try {
		throw { item: 6 };
	} catch ({ item }) {
		const read = () => item;
		let held = read();
		note(held, read(), item);
	}
	var item;
}
called();
pattern();
closure();
console.log(log.join());
