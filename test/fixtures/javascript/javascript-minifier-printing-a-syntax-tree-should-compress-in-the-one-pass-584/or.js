console.destination.value = (console.step("a", 0),
console.step("b", console.values.b))
	? console.step("e", 11)
	: (console.step("c", 0), console.step("d", console.values.d))
		? console.step("e", 11)
		: console.step("f", 22);
