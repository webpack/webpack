import * as library from "./index";

export let count = 0;

export const increment = () => {
	count++;
};

it("should load a library whose entry imports itself", () => {
	increment();

	expect(library.count).toBe(1);
});
