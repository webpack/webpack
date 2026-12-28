import { binding, direct, esModule, fn, json, member } from "./barrel";
import { direct as starDirect, renamed, renamedJson } from "./esm-barrel";
import {
	esModule as skippedEsModule,
	fn as skippedFn,
	target as skippedTarget
} from "./skipped-barrel";
import { esModuleDefault, jsonA, jsonDefault } from "./strict.mjs";

const raw = require("./target");

it("should read the `default` member of a CommonJS re-export", () => {
	expect(binding.default).toBe(raw.default);
	expect(direct.default).toBe(raw.default);
	expect(member.default).toBe("inner");
	expect(fn.default).toBe("default");
	expect(json.default).toBe("default");
	expect(esModule.default).toBe("default");
});

it("should read it through an ESM re-export", () => {
	expect(renamed.default).toBe(raw.default);
	expect(renamedJson.default).toBe("default");
	expect(starDirect.default).toBe(raw.default);
});

it("should read it from a strict ES module", () => {
	expect(esModuleDefault).toBe("default");
	expect(jsonDefault).toBe("default");
	expect(jsonA).toBe("a");
});

it("should pass on the raw exports object", () => {
	const values = [binding, direct, renamed, starDirect];
	for (const value of values) expect(value).toBe(raw);
});

it("should still skip a barrel when the value stays the same", () => {
	expect(skippedTarget.a).toBe("a");
	expect(skippedFn()).toBe("called");
	expect(skippedEsModule.default).toBe("default");
	expect(__webpack_modules__["./skipped-barrel.js"]).toBe(undefined);
});
