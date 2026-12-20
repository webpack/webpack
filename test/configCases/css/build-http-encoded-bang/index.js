import "./style.css";

it("should fetch a url() with an encoded '!' in fetched CSS by its decoded name", () => {
	const links = document.getElementsByTagName("link");
	const css = [];

	for (const link of links) {
		css.push(link.sheet.css);
	}

	expect(css.join("")).toMatch(/url\([0-9a-f]+\.svg\)/);
});
