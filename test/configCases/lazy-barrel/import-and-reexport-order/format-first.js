import { format } from "./pkg/index.js";
import { useParse } from "./late1.js";

it("should not provide an unused re-export when `parse` is requested late", () => {
	expect(format()).toBe("format");
	expect(useParse()).toBe("helper");
});
