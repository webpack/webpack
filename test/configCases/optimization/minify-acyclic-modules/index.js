it("should inline a constant into a function of a module no import cycle reaches", () =>
	import("./acyclic").then(({ describe, other }) => {
		expect(describe()).toBe("[acyclic label]2,4");
		expect(other()).toBe("[other]");
	}));

it("should keep the dead zone of a module an import cycle reaches", () =>
	import("./cycle-a").then(({ early, late }) => {
		expect(early).toBe("ReferenceError");
		expect(late()).toBe("cyclic label");
	}));
