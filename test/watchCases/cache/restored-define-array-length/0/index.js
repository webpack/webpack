import { trailing } from "./trailing.js";
import { holes } from "./holes.js";
import { nested } from "./nested.js";
import { shape } from "./shape.js";

const expanded = WATCH_STEP === "1";

it("should restore the current length of an array with trailing holes", () => {
	expect(trailing).toStrictEqual(expanded ? [1, ,] : [1]);
});

it("should restore the current length of an array containing only holes", () => {
	expect(holes).toStrictEqual(expanded ? [, , ,] : []);
});

it("should restore the current length of nested arrays", () => {
	expect(nested.array).toStrictEqual(expanded ? [[2, ,]] : [[2]]);
});

it("should distinguish arrays from objects with the same keys", () => {
	expect(shape).toStrictEqual(expanded ? [1] : { 0: 1 });
});
