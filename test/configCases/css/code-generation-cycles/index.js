// Consumers come first, so generating every waiting module at once would
// generate them before the values they read.
import "./consumer.module.css";
import "./other.module.css";
import "./self-consumer.module.css";
import "./bridge.module.css";
import "./left.module.css";
import "./right.module.css";
import "./self.module.css";
import "./ring.module.css?0";

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");

/**
 * @param {string} file file name in the output directory
 * @returns {string} the file's content
 */
const read = (file) => fs.readFileSync(path.join(__dirname, file), "utf-8");

/**
 * @param {string} css emitted CSS
 * @param {string} className local class name
 * @returns {string | null} the first declaration of that class, spaced as
 * unminified CSS prints it, with a minifier's unitless zero read back as `0px`
 */
const declarationOf = (css, className) => {
	const match = new RegExp(
		`\\.[^\\s{]*${className}\\s*\\{\\s*([^:;}]+?)\\s*:\\s*([^;}]+?)\\s*[;}]`
	).exec(css);
	return match && `${match[1]}: ${match[2] === "0" ? "0px" : match[2]}`;
};

it("should generate modules that read a cycle after the cycle", () => {
	const { order } = JSON.parse(read("code-generation.json"));
	/**
	 * @param {string} dependency file generated first
	 * @param {string} consumer file generated after it, when it is generated
	 * @returns {void}
	 */
	const expectBefore = (dependency, consumer) => {
		if (!order.includes(consumer)) return;
		expect(order.indexOf(dependency)).toBeGreaterThanOrEqual(0);
		expect(order.indexOf(dependency)).toBeLessThan(order.indexOf(consumer));
	};
	expectBefore("left.module.css", "bridge.module.css");
	expectBefore("bridge.module.css", "consumer.module.css");
	expectBefore("right.module.css", "other.module.css");
	expectBefore("self.module.css", "self-consumer.module.css");

	const css = read(`bundle${__STATS_I__}.css`);
	expect(declarationOf(css, "bridge-consumer")).toBe("width: 1px");
	expect(declarationOf(css, "cycle-consumer")).toBe("height: 2px");
	expect(declarationOf(css, "self-consumer")).toBe("margin: 3px");
});

it("should resolve every value in a ring of modules", () => {
	const css = read(`bundle${__STATS_I__}.css`);
	for (let i = 0; i < RING_SIZE; i++) {
		expect(declarationOf(css, `ring-${i}`)).toBe(
			`width: ${(i + 1) % RING_SIZE}px`
		);
	}
});

it("should find the ring without a search from every module", () => {
	const { calls } = JSON.parse(read("code-generation.json"));
	// One search per module would take RING_SIZE * RING_SIZE lookups.
	expect(calls).toBeGreaterThanOrEqual(RING_SIZE);
	expect(calls).toBeLessThan(RING_SIZE * 20);
});
