import { value } from "./lib/esm";
import { target } from "./lib/loose";
import { flagged as starred } from "./lib/star";
import { flagged } from "./lib/strict.mjs";
import { config } from "./lib/through-commonjs";

it("should run a barrel kept for a strict importer's interop", () => {
	expect(flagged.default.default).toBe("light");
	expect(flagged.dark).toBe("dark");
});

it("should run a kept barrel behind a star re-export", () => {
	expect(starred.default.default).toBe("light");
});

it("should run a barrel kept for the flag of its namespace object", () => {
	expect(target.__esModule).toBe(true);
});

it("should run a barrel kept for a member of a CommonJS re-export", () => {
	expect(config.default).toBe("light");
});

it("should still skip a barrel of ES modules", () => {
	expect(value).toBe("value");
});
