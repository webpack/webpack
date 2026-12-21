import icon from "./icons.svg#icon";
import both from "./icons.svg?query#icon";
import plain from "./icons.svg?plain";
import small from "./icons.svg?auto#icon";
import text from "./icons.svg?text#icon";
import custom from "./icons.svg?custom#icon";

const BASE64 = /^data:image\/svg\+xml;base64,[\d+/=A-Za-z]+$/;

it("should keep the fragment of an inlined asset", () => {
	expect(plain).toMatch(BASE64);
	expect(icon).toBe(`${plain}#icon`);
	expect(both).toBe(`${plain}#icon`);
	expect(small).toBe(`${plain}#icon`);
	expect(text).toMatch(/^data:image\/svg\+xml,%3Csvg[^#]+#icon$/);
});

it("should keep the fragment in new URL()", () => {
	expect(new URL("./icons.svg#icon", import.meta.url).href).toBe(
		`${plain}#icon`
	);
});

it("should not touch what a dataUrl function returns", () => {
	expect(custom).toBe("data:custom");
});

it("should keep the fragment in CSS", () => {
	const css = require("fs").readFileSync(
		require("path").join(__STATS__.outputPath, "style.css"),
		"utf8"
	);
	expect(css).toContain(`url(${plain}#icon)`);
	expect(css).toContain(`url(${plain})`);
});
