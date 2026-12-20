function leaked() {
	block: {
		{
			let o = 1;
			do {} while (o-- > 0);
		}
	}
	try {
		return o;
	} catch (error) {
		return error.name;
	}
}

var t = 5;
function shadowed() {
	if (t-- <= 0) return "early";
	block: {
		{
			let t = 3;
			while (t-- > 0) {}
		}
	}
	return t;
}

function g() {
	return 1;
}
function thenCall() {
	block: {
		if ("q") {
			const c = log.length + g();
			log.push(c);
		}
	}
	log.push(g());
}
function thenTemplate() {
	block: {
		if ("q") {
			const c = log.length + g();
			log.push(c);
		}
	}
	`${log.push(g())}`;
}
var log = [];

it("should keep the block a label's body prints as", () => {
	expect(leaked()).toBe("ReferenceError");
	expect(shadowed()).toBe(4);
});

it("should keep the branch a labeled `if` with a known test prints", () => {
	log.length = 0;
	thenCall();
	expect(log).toEqual([1, 1]);
	log.length = 0;
	thenTemplate();
	expect(log).toEqual([1, 1]);
});
