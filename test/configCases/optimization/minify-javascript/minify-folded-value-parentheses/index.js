function attempt(run) {
	try {
		return run();
	} catch (error) {
		return `threw ${error.name}`;
	}
}

it("should keep the parentheses of a sequence read off or constructed", () => {
	expect(attempt(() => (true, undefined).x)).toBe("threw TypeError");
	expect(attempt(() => delete (1, undefined)[0])).toBe("threw TypeError");
	expect(attempt(() => (1, Infinity)[0])).toBe(undefined);
	expect(attempt(() => (1.5, Infinity)?.x)).toBe(undefined);
	expect(attempt(() => new (0, undefined)())).toBe("threw TypeError");
	expect(attempt(() => (1, [undefined][0]).x)).toBe("threw TypeError");
});

it("should keep the parentheses of an array element read off", () => {
	expect(attempt(() => [, undefined][1].x)).toBe("threw TypeError");
	expect(attempt(() => [[undefined]][0][0].x)).toBe("threw TypeError");
	expect(attempt(() => [void 0][0].x)).toBe("threw TypeError");
});

it("should keep the parentheses of the expression a read prints as", () => {
	expect(attempt(() => {
		const a = -1;
		return (0, a).x;
	})).toBe(undefined);
	expect(attempt(() => {
		const a = true;
		return (0, a).x;
	})).toBe(undefined);
	expect(attempt(() => {
		const a = () => 1;
		return (0, a).x;
	})).toBe(undefined);
	expect(attempt(() => new (0, true)())).toBe("threw TypeError");
});

it("should keep the parentheses of a class's heritage", () => {
	expect(attempt(() => typeof class A extends [void 0][0] {})).toBe(
		"threw TypeError"
	);
	expect(attempt(() => typeof class A extends [true][0] {})).toBe(
		"threw TypeError"
	);
	expect(attempt(() => typeof class A extends [-1][0] {})).toBe(
		"threw TypeError"
	);
});
