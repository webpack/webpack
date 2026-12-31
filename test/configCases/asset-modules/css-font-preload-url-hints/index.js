"use strict";

import "./style.css";

const findLink = (predicate) =>
	document.head._children.find((el) => el._type === "link" && predicate(el));

it("should still preload a font that no urlHints rule matches", () => {
	const on = findLink((l) => l.href.endsWith("/on.woff2"));
	expect(on).toBeDefined();
	expect(on.rel).toBe("preload");
	expect(on.as).toBe("font");
});

it("should let a urlHints rule with `preload: false` turn off the fontPreload seed", () => {
	const off = findLink((l) => l.href.endsWith("/off.woff2"));
	expect(off).toBeUndefined();
});