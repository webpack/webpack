import { a } from "./a";
import b from "./b";

it("should read this step's values once hashing works again", () => {
	expect(a).toBe(`a-${WATCH_STEP}`);
	expect(b).toBe("b");
});
