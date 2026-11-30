import text from "./file.dat" assert { type: "text" };
import bytes from "./file.dat?bytes" assert { type: "bytes" };

it("should apply legacy assert for text and bytes imports", async () => {
	expect(text).toBe("hello");
	expect(bytes).toBeInstanceOf(Uint8Array);
	expect(Array.from(bytes)).toEqual([104, 101, 108, 108, 111]);

	const dyn = await import("./file.dat?dyn", { assert: { type: "text" } });
	expect(dyn.default).toBe("hello");
});
