import homeSource from "./home.html";
import quoteAttributes from "../_helpers/quoteAttributes.mjs";
const home = quoteAttributes(homeSource);

it("should name a srcdoc's inline script after the page holding it", () => {
	// The srcdoc is a page webpack writes, so it has no path of its own and
	// its `<script>` carries no url — the page holding it lends the name.
	expect(home).toMatch(/src=(&quot;)?home\d*\.js(&quot;)?[\s>]/);
	expect(home).not.toContain("var marker");
});
