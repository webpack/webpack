import "./style.module.css";
import "./without-values.module.css";

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

const css = fs.readFileSync(path.join(__dirname, "bundle0.css"), "utf-8");

/**
 * The value of a declaration in the rule holding the given local class.
 * @param {string} className unscoped class name
 * @param {string} property declaration property name
 * @returns {string} the emitted declaration value
 */
const declarationValue = (className, property) => {
	const rule = new RegExp(
		`\\.[^\\s{}]*_css-${className}\\s*\\{[^}]*?${property}:\\s*([^;]+)`
	).exec(css);
	expect(rule).not.toBe(null);
	return rule[1].trim();
};

const expectNoUnresolvedValues = (value) => {
	expect(value).not.toMatch(/\b(?:duration|delay)\b/);
};

it("should substitute @values in bare, longhand, and transition values", () => {
	const bare = declarationValue("bare", "animation");
	expect(bare).toMatch(/300\s*ms/);
	expect(bare).toMatch(/100\s*ms/);

	const longhands = declarationValue("calcInLonghands", "animation-duration");
	expect(longhands).toMatch(/calc\(300\s*ms\s*\*\s*2\)/);
	expect(declarationValue("calcInLonghands", "animation-delay")).toMatch(
		/calc\(100\s*ms\s*\*\s*3\)/
	);

	const transition = declarationValue("calcInTransition", "transition");
	expect(transition).toMatch(/calc\(300\s*ms\s*\*\s*2\)/);
	expect(transition).toMatch(/calc\(100\s*ms\s*\*\s*3\)/);
});

it("should substitute @values in animation shorthand calc expressions", () => {
	const shorthand = declarationValue("calcInShorthand", "animation");
	expect(shorthand).toMatch(/calc\(300\s*ms\s*\*\s*2\)/);
	expect(shorthand).toMatch(/calc\(100\s*ms\s*\*\s*3\)/);
	expectNoUnresolvedValues(shorthand);

	const commaSeparated = declarationValue("commaSeparated", "animation");
	expect(commaSeparated.match(/calc\(/g)).toHaveLength(4);
	expect(commaSeparated).toMatch(/calc\(300\s*ms\s*\*\s*2\)/);
	expect(commaSeparated).toMatch(/calc\(100\s*ms\s*\*\s*3\)/);
	expect(commaSeparated).toMatch(/calc\(100\s*ms\s*\*\s*2\)/);
	expect(commaSeparated).toMatch(/calc\(300\s*ms\s*\*\s*3\)/);
	expect(commaSeparated.split(",")).toHaveLength(2);
	expectNoUnresolvedValues(commaSeparated);

	const uppercase = declarationValue("uppercaseCalc", "animation");
	expect(uppercase).toMatch(/calc\(300\s*ms\s*\*\s*2\)/i);
	expect(uppercase).toMatch(/calc\(100\s*ms\s*\*\s*3\)/i);
	expectNoUnresolvedValues(uppercase);

	const nested = declarationValue("calcNested", "animation");
	expect(nested).toMatch(/max\(300\s*ms\s*\*\s*2,/);
	expect(nested).toMatch(/min\(100\s*ms\s*\*\s*3,/);
	expectNoUnresolvedValues(nested);
});

it("should leave animation calc expressions unchanged without @value definitions", () => {
	const animation = declarationValue("withoutValues", "animation");
	expect(animation).toMatch(/calc\(1s\s*\*\s*2\)/);
	expect(animation).toMatch(/calc\(2s\s*\*\s*3\)/);
});
