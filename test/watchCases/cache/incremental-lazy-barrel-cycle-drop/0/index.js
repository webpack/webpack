import value from "./value";
import { kept } from "./lib";

it("should drop what only a barrel in a cycle keeps", () => {
	expect(kept).toBe("kept");
	expect(typeof value).toBe(WATCH_STEP === "0" ? "function" : "string");
	const ids = Object.keys(__webpack_modules__);
	for (const name of ["requester", "extra"]) {
		expect(ids.some((id) => id.includes(`${name}.js`))).toBe(
			WATCH_STEP === "0"
		);
	}
});
