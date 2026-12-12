it("keeps on a thread a loader whose imports a clone keeps as they are", () => {
	expect(require("./kept.txt")).toEqual({
		thread: true,
		thrown: true,
		key: [1],
		value: 1,
		default: "default"
	});
});

it("builds on the main thread a loader whose imports a clone would change", () => {
	expect(require("./changed.txt")).toEqual({
		thread: false,
		read: {
			point: 1,
			bytes: true,
			registry: "Registry",
			bag: "Bag",
			coded: "E_CODE",
			custom: "CustomError",
			pattern: 3,
			empty: null,
			list: "List",
			getter: ["thrown"]
		}
	});
});
