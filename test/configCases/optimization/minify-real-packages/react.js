const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");

it("react and react-dom render hooks, context, lists and escaped content", () => {
	const Currency = React.createContext("USD");
	/**
	 * @param {{ name: string, amount: number }} props an invoice row
	 * @returns {React.ReactElement} the row
	 */
	function Row(props) {
		const currency = React.useContext(Currency);
		const [amount] = React.useState(props.amount);
		const label = React.useMemo(
			() => `${currency} ${amount}`,
			[currency, amount]
		);
		return React.createElement("li", null, `${props.name}: ${label}`);
	}
	const rows = [
		{ name: "A&B", amount: 12 },
		{ name: "<Ada>", amount: 8 }
	];
	const tree = React.createElement(
		Currency.Provider,
		{ value: "EUR" },
		React.createElement(
			"ul",
			{ title: 'invoice "paid"' },
			rows.map((row) => React.createElement(Row, { ...row, key: row.name }))
		)
	);
	expect(renderToStaticMarkup(tree)).toBe(
		'<ul title="invoice &quot;paid&quot;"><li>A&amp;B: EUR 12</li><li>&lt;Ada&gt;: EUR 8</li></ul>'
	);
});

it("react clones children while preserving their values", () => {
	const children = React.Children.toArray([
		React.createElement("span", { key: "a" }, "first"),
		null,
		React.createElement("span", { key: "b" }, "second")
	]);
	expect(children).toHaveLength(2);
	expect(
		renderToStaticMarkup(React.cloneElement(children[1], { title: "last" }))
	).toBe('<span title="last">second</span>');
});
