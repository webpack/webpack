import a from "./a";
import b from "./b";

it("resolves the shared request for each issuer", () => {
	expect(a).toBe("a");
	expect(b).toBe("b");
});
