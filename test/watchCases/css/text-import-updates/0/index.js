import text from "./text.css";

it("should inline the current text of an @import into a text export", () => {
	const tone = WATCH_STEP === "1" ? "green" : "blue";
	expect(text).toMatch(
		new RegExp(`\\.imported\\s*\\{\\s*color:\\s*${tone};?\\s*\\}`)
	);
	expect(text).toMatch(/\.text\s*\{\s*color:\s*red;?\s*\}/);
});
