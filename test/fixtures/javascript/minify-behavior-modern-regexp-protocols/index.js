const events = [];
const pattern = /(?<letter>a)(b)/dg;
const result = pattern.exec("zab ab");
console.log(result[0], result.groups.letter, JSON.stringify(result.indices), pattern.lastIndex);
console.log("ab ab".replace(pattern, (...values) => {
	events.push(values[0], values[1], values[2], values[3]);
	return values[1].toUpperCase();
}), events.join("|"), pattern.lastIndex);
try {
	const set = new RegExp("[\\p{ASCII}&&\\p{Letter}]", "v");
	console.log(set.test("a"), set.test("1"), set.test("é"));
} catch (error) { console.log(error.name); }
