import a from "./dir/a";
import b from "./dir/b";

it("should not share a resolve a plugin answers per issuer", () => {
	expect(a).toBe("a");
	expect(b).toBe("b");
});
