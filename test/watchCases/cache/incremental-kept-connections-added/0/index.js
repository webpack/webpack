import { a } from "./a";

it("should set the issuer an added import gives, as a fresh build does", () => {
	expect(a).toBe(0);
});
