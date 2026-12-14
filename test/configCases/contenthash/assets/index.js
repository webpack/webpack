import img from "./1.jpg";

it("should compile", () => {
	expect(typeof img).toBe("string");
	// read the value so a minimizer keeps it, and the hash follows the asset
	expect(img).toBe(String(img));
});
