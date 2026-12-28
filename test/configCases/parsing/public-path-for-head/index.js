import { readSlot } from "./served";

it("should write the slot from a for-of head", () => {
	for (__webpack_public_path__ of ["https://forof.example.com/"]);

	expect(readSlot()).toBe("https://forof.example.com/");
});

it("should write the slot from a for-in head", () => {
	for (__webpack_public_path__ in { "https://forin.example.com/": 1 });

	expect(readSlot()).toBe("https://forin.example.com/");
});
