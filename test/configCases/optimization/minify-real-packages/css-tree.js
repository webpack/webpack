const csstree = require("css-tree");

it("css-tree rewrites declarations in a stylesheet", () => {
	const tree = csstree.parse(".card { color: red; margin: 0 2px; }");
	const properties = [];
	csstree.walk(tree, {
		visit: "Declaration",
		enter(node) {
			properties.push(node.property);
			if (node.property === "color")
				node.value = csstree.parse("blue", { context: "value" });
		}
	});
	expect(properties).toEqual(["color", "margin"]);
	expect(csstree.generate(tree)).toBe(".card{color:blue;margin:0 2px}");
});

it("css-tree validates properties and round trips selectors", () => {
	expect(csstree.lexer.matchProperty("color", "rgb(1, 2, 3)").error).toBeNull();
	expect(csstree.lexer.matchProperty("color", "10px").error).not.toBeNull();
	const selector = '.card > a:hover, [data-kind="a"]';
	const printed = csstree.generate(
		csstree.parse(selector, { context: "selectorList" })
	);
	expect(printed).toBe('.card>a:hover,[data-kind="a"]');
});
