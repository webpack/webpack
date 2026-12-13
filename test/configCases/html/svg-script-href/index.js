import pageSource from "./page.html";
import namespaceSource from "./namespace.html";
import quoteAttributes from "../_helpers/quoteAttributes";
const page = quoteAttributes(pageSource);
const namespace = quoteAttributes(namespaceSource);

it("should bundle SVG <script xlink:href> and <script href> as entry chunks", () => {
	expect(page).not.toContain("./entry.js");
	expect(page).not.toContain("./entry2.js");
	expect(page).toMatch(/<script xlink:href="entry\.js">/);
	expect(page).toMatch(/<script href="entry2\.js">/);
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(pageSource).toMatchSnapshot();
	}
});

it("should not inline script content when href is present", () => {
	expect(page).not.toContain("data:text/javascript");
});

it("should read a script's URL from the attribute its namespace defines", () => {
	// SVG ignores `src`, and HTML ignores `href`, so neither is bundled.
	expect(namespace).toContain('<script src="./entry.js">');
	expect(namespace).toMatch(/<script src="[^"]+\.js" href="\.\/entry2\.js"><\/script>/);
	expect(namespace).not.toContain("window.htmlInline");
	// An SVG script loads its extracted body through `href`.
	expect(namespace).toMatch(/<svg[^>]*>\s*<script href="[^"]+\.js"><\/script>/);
	expect(namespace).not.toContain("window.svgInline");
	// A MathML `<script>` is not a script: its body stays text.
	expect(namespace).toContain('<math><script src="./entry.js">MathML text.</script></math>');
	expect(namespace).toContain("<math><script>More MathML text.</script></math>");
});
