let count = 0;
function next() {
	return ++count;
}
console.log(next());
console.log(next(), next());

const later = [];
for (const name of ["a", "b"]) {
	let own = 0;
	const step = () => own++;
	later.push(() => [name, step(), step(), own]);
}
console.log(later[0](), later[1]());

(count => {
	// The parameter here hides the name the function updates.
	console.log(next(), count);
})("hidden");
console.log(count);
