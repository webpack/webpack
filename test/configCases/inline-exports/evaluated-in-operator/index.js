import * as m from "./constants";
import { aaa, nil } from "./constants";

it("should keep 'in' existence check working when exports are inlined", () => {
	expect("aaa" in m).toBe(true);
	expect("bbb" in m).toBe(true);
	expect("obj" in m).toBe(true);
	expect("ccc" in m).toBe(false);
});

it("should keep 'in' on an inlined export working", () => {
	expect(nil !== null && "debug" in nil).toBe(false);
	expect(() => "debug" in nil).toThrow(TypeError);
	expect(() => "x" in aaa).toThrow(TypeError);
});
