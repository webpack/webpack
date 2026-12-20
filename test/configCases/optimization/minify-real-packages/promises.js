const { Polyfill } = require("es6-promise-polyfill");

it("es6-promise-polyfill assimilates thenables only once", async () => {
	const calls = [];
	const value = await Polyfill.resolve({
		then(resolve, reject) {
			calls.push("then");
			resolve(4);
			reject(new Error("ignored"));
			resolve(9);
		}
	}).then((number) => {
		calls.push(number);
		return number + 3;
	});
	expect(value).toBe(7);
	expect(calls).toEqual(["then", 4]);
});

it("es6-promise-polyfill preserves all order and rejection recovery", async () => {
	expect(
		await Polyfill.all([Polyfill.resolve(2), 3, Polyfill.resolve(4)])
	).toEqual([2, 3, 4]);
	const failure = new Error("retry");
	const result = await Polyfill.reject(failure)
		.catch((error) => {
			expect(error).toBe(failure);
			return 5;
		})
		.then((value) => value * 2);
	expect(result).toBe(10);
});
