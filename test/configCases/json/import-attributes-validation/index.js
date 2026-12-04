import typed from "./data.json" with { type: "json" };
import text from "./file.txt" with { type: "text" };
import bytes from "./file.txt?bytes" with { type: "bytes" };
import custom from "./data.json?custom" with { mode: "raw" };
import unknownType from "./data.json?foo" with { type: "foo" };
import unknownKey from "./data.json?key" with { foo: "bar" };
import { a as reexported } from "./reexport.js";

it("builds handled attributes without warnings", () => {
	expect(typed).toEqual({ a: 1 });
	expect(text).toBe("hello\n");
	expect(bytes).toBeInstanceOf(Uint8Array);
	expect(custom).toBe("raw");
});

it("still builds an import whose attributes no rule handles", async () => {
	expect(unknownType).toEqual({ a: 1 });
	expect(unknownKey).toEqual({ a: 1 });
	expect(reexported).toEqual({ a: 1 });
	expect((await import("./data.json?dynamic", { with: { type: "baz" } })).default).toEqual({ a: 1 });
});
