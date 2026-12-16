let count = 0;
function make() {
	count++;
	return { value: count };
}
const made = make();
console.log(made.value);
if (count) {
	const again = make();
	console.log(again.value, count);
}
