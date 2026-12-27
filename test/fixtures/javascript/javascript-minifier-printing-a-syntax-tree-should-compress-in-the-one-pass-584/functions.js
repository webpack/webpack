console.destination.value = (console.step("a", 0),
console.step("b", console.values.b))
	? (console.step("c", 0), console.step("d", console.values.d))
		? function () {
				return 11;
			}
		: function () {
				return 22;
			}
	: function () {
			return 22;
		};
