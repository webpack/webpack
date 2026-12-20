import "./style.css";

it("collects injected styles on a target without a document", () => {
	expect(__webpack_css_server_styles__).toMatch(/max-width:\s*40rem/);
});
