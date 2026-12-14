import pageSource from "./page.html";
import quoteAttributes from "../_helpers/quoteAttributes.mjs";
const page = quoteAttributes(pageSource);

/**
 * @param {string} html markup
 * @returns {string} the markup of the frame in its first `srcdoc`
 */
const frameOf = (html) => {
	const match = /srcdoc="([^"]*)"/.exec(html);
	if (!match) throw new Error("no srcdoc");
	return match[1]
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'")
		.replace(/&amp;/g, "&");
};

it("should build `<iframe srcdoc>` frames only so deep", () => {
	let html = page;
	for (let depth = 0; depth <= 32; depth++) {
		// Each level up to the limit is built, with its image bundled...
		expect(html).toContain(`<img src="handled-image.png" alt="${depth}">`);
		html = quoteAttributes(frameOf(html));
	}
	// ...and the frames past it are left as written.
	expect(html).toContain('<img src="image.png" alt="33">');
	expect(quoteAttributes(frameOf(html))).toContain(
		'<img src="image.png" alt="34">'
	);
});
