const { parse, tokenizer } = require("acorn");

it("acorn parses modern code and keeps literal values and source ranges", () => {
	const source = "const answer = input?.value ?? 42;";
	const tree = parse(source, { ecmaVersion: "latest", ranges: true });
	const expression = tree.body[0].declarations[0].init;
	expect(expression.type).toBe("LogicalExpression");
	expect(expression.operator).toBe("??");
	expect(expression.right.value).toBe(42);
	expect(source.slice(...expression.range)).toBe("input?.value ?? 42");
	expect(() => parse("const =", { ecmaVersion: "latest" })).toThrow(
		SyntaxError
	);
});

it("acorn tokenizes regular expressions and template substitutions", () => {
	const tokens = Array.from(
		tokenizer("/a+/gi.test(`x${value}`)", { ecmaVersion: "latest" })
	);
	expect(tokens[0].value.pattern).toBe("a+");
	expect(tokens[0].value.flags).toBe("gi");
	expect(tokens.map((token) => token.type.label)).toEqual([
		"regexp",
		".",
		"name",
		"(",
		"`",
		"template",
		"${",
		"name",
		"}",
		"template",
		"`",
		")"
	]);
});
