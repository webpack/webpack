import * as m from "./constants";
import { aaa, config, str } from "./constants";
import { config as reexportedConfig } from "./reexport";

it("should keep 'in' existence check working when exports are inlined", () => {
	expect("aaa" in m).toBe(true);
	expect("bbb" in m).toBe(true);
	expect("obj" in m).toBe(true);
	expect("ccc" in m).toBe(false);
});

it("should handle 'in' on an inlined constant export without throwing at build time", () => {
	expect(config !== null && "debug" in config).toBe(false);
	expect(m.config !== null && "debug" in m.config).toBe(false);
	expect(reexportedConfig !== null && "debug" in reexportedConfig).toBe(false);

	expect(() => {
		"x" in aaa;
	}).toThrow(TypeError);

	expect(() => {
		"length" in str;
	}).toThrow(TypeError);

	expect(() => {
		"b" in config.a;
	}).toThrow(TypeError);
});
