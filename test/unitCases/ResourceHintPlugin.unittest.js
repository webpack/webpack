"use strict";

// Rules and precedence are covered by `configCases/html/url-hints-rules`.
// No build reaches this fallback: the taps are copied into child compilers too.
const ResourceHintPlugin = require("../../lib/prefetch/ResourceHintPlugin");

/** @import Compilation from "../../lib/Compilation" */
/** @import Module from "../../lib/module/Module" */

describe("ResourceHintPlugin.getCompilationResolver", () => {
	it("returns an empty resolver when no plugin instance ran on this compilation", () => {
		const resolver = ResourceHintPlugin.getCompilationResolver(
			/** @type {Compilation} */ ({})
		);
		expect(resolver.hints).toBeUndefined();
		expect(resolver.getHtmlHinted("any")).toEqual([]);
		expect(resolver.isHtmlHinted(/** @type {Module} */ ({}))).toBe(false);
		expect(resolver.getEntrypointHints("any")).toEqual([]);
	});
});

describe("ResourceHintPlugin guessAsAttribute", () => {
	const {
		guessAsAttribute
	} = require("../../lib/prefetch/parseResourceHintOptions");

	it("guesses from the path part and ignores the query", () => {
		expect(guessAsAttribute("./img.png")).toBe("image");
		expect(guessAsAttribute("./img.PNG?v=1")).toBe("image");
		expect(guessAsAttribute("./font.woff2?#hash")).toBe("font");
		expect(guessAsAttribute("./a.css?b.png")).toBe("style");
		expect(guessAsAttribute("./a.mjs")).toBe("script");
		expect(guessAsAttribute("./a.tsx?x")).toBe("script");
		expect(guessAsAttribute("./a.ogg")).toBe("audio");
		expect(guessAsAttribute("./a.webm")).toBe("video");
		expect(guessAsAttribute("./a.vtt")).toBe("track");
		expect(guessAsAttribute("./data.json")).toBe("fetch");
	});

	it("stays linear on a long query that holds a newline", () => {
		const request = `./img.png?${".png?".repeat(16000)}\nx`;
		expect(guessAsAttribute(request)).toBe("image");
	});
});
