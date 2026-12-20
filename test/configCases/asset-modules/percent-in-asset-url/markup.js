import fs from "fs";
import path from "path";
import "./style.css";

const read = (name) => fs.readFileSync(path.join(__dirname, name), "utf8");

it("escapes asset urls in CSS, HTML, resource hints and a web manifest", () => {
	const { icons } = JSON.parse(read("site%50.webmanifest"));

	expect(read("markup.css")).toContain("style-asset%2550.svg");
	expect(read("markup.html")).toContain("site%2550.webmanifest");
	expect(read("markup.html")).toContain("/images%20dir/override%2550.txt");
	expect(icons[0].src).toBe("/images%20dir/override%2550.txt");
	expect(read("style-asset%50.svg")).toContain("<svg");
	expect(read("override%50.txt").trim()).toBe("override content");
	expect(
		document.head._children.find(
			(element) =>
				element.rel === "preload" &&
				element.href.endsWith("/style-asset%2550.svg")
		)
	).toBeDefined();
	expect(
		__STATS__.children[__STATS_I__].entrypoints.markup.resourceHints
	).toEqual(
		expect.arrayContaining([
			expect.objectContaining({ href: "style-asset%2550.svg", rel: "preload" })
		])
	);
});
