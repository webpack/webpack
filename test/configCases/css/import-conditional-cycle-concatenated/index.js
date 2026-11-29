import "./a.css";

it("should keep the import cycle check of a copy in a concatenated module", () => {
	const css = [...document.getElementsByTagName("style")]
		.map((style) => style.textContent)
		.join("\n");
	expect(css.match(/\.a \{/g)).toHaveLength(1);
	expect(css.match(/\.b \{/g)).toHaveLength(1);
	expect(css).not.toMatch(/@media screen/);
});
