import a from "./a";
import b from "./b";

it("reuses one factorization for the same request from two issuers", () => {
	expect(a).toBe("shared");
	expect(b).toBe("shared");
});
