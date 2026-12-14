function visit(first, second, third, effect) {
	if (!first()) if (!second()) if (!third()) effect();
}
for (let mask = 0; mask < 8; mask++) {
	const read = bit => () => (console.log(bit), mask & bit);
	visit(read(1), read(2), read(4), () => console.log("effect"));
}
