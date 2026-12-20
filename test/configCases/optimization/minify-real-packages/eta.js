const { Eta } = require("eta");

it("eta compiles loops and escapes interpolated values", () => {
	const eta = new Eta({ autoEscape: true });
	expect(
		eta.renderString(
			"<ul><% it.items.forEach(function(item) { %><li><%= item %></li><% }) %></ul>",
			{
				items: ["A&B", "<Ada>"]
			}
		)
	).toBe("<ul><li>A&amp;B</li><li>&lt;Ada&gt;</li></ul>");
});

it("eta keeps raw interpolation and conditional branches", () => {
	const eta = new Eta();
	const template =
		"<% if (it.show) { %><%~ it.html %><% } else { %>hidden<% } %>";
	expect(eta.renderString(template, { show: true, html: "<b>paid</b>" })).toBe(
		"<b>paid</b>"
	);
	expect(eta.renderString(template, { show: false, html: "ignored" })).toBe(
		"hidden"
	);
});
