import { pkg } from "pkg";
import shared from "./shared";

it("should rebuild the module a child compilation reads too", () => {
	expect(pkg).toBe("pkg!");
	expect(shared).toBe(`shared${WATCH_STEP === "3" ? "2" : WATCH_STEP}`);
});
