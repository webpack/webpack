import literalUrl from "./literal%20name.txt";
import "./function.js";

// ESM bakes the url instead of reading the wrapper, whose Node export is a file path.
it("should keep the escaped url of an asset a static import also reads", () => {
	expect(typeof literalUrl).toBe("string");
	expect(new URL("./literal%20name.txt", import.meta.url).href).toBe(
		"https://example.com/app/images/literal%2520name.txt"
	);
});
