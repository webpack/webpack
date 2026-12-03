import { format } from "./pkg/index.js";
import { useParse } from "./early.js";

it("should not provide an unused re-export when `parse` is requested early", () => {
	expect(format()).toBe("format");
	expect(useParse()).toBe("helper");
});
