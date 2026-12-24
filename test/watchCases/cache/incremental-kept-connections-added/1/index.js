import { a } from "./a";
import { x } from "./x";

it("should set the issuer an added import gives, as a fresh build does", () => {
	expect(a).toBe(x);
});
