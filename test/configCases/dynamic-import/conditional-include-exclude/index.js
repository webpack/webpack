const pick = n =>
	import(
		/* webpackExclude: /b\.js$/ */ n === 1 ? "./a.js" : "./b.js"
	);

it("should keep webpackExclude for a conditional import()", () =>
	pick(1)
		.then(module => {
			expect(module.default).toBe("a");
			return pick(2);
		})
		.then(
			() => {
				throw new Error("the excluded branch should not load");
			},
			err => {
				expect(err.code).toBe("MODULE_NOT_FOUND");
			}
		));
