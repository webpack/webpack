let calls = 0;
function test() {
	console.log(++calls);
	return calls % 2;
}
let previous;
for (let i = 0; i < 2; i++) {
	const chosen = test() ? function () {} : function () {};
	console.log(previous === chosen, chosen.name);
	previous = chosen;
}
