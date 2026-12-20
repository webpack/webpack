import a from "./dir/a";
import b from "./dir/b";
import c from "./dir/c";

it("should resolve requests shared by modules of one directory", () => {
	expect(a).toEqual(["shared", undefined]);
	expect(b).toEqual(["shared", undefined]);
	expect(c).toEqual(["shared", undefined]);
});
