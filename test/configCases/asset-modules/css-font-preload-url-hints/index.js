"use strict";

import "./style.css";

const cleared = new URL("./cleared.png", import.meta.url);
const plain = new URL("./plain.png", import.meta.url);

const commentOff = new URL(
	/* webpackPrefetch: false */ "./comment-off.png",
	import.meta.url
);
const commentPlain = new URL(
	/* webpackFetchPriority: false */ "./comment-plain.png",
	import.meta.url
);

const findLink = (file) =>
	document.head._children.find(
		(el) => el._type === "link" && el.href.endsWith(`/${file}`)
	);

it("should still preload a font that no urlHints rule matches", () => {
	const link = findLink("on.woff2");
	expect(link).toBeDefined();
	expect(link.rel).toBe("preload");
	expect(link.as).toBe("font");
});

it("should let a rule with `preload: false` turn off the fontPreload default", () => {
	expect(findLink("off.woff2")).toBeUndefined();
});

it("should let a rule turn the fontPreload default into a prefetch", () => {
	const link = findLink("prefetched.woff2");
	expect(link).toBeDefined();
	expect(link.rel).toBe("prefetch");
	expect(link.as).toBe("font");
	expect(link.getAttribute("fetchpriority")).toBe("low");
});

it("should let a later rule turn off `prefetch`", () => {
	expect(cleared.href).toContain("cleared.png");
	expect(findLink("cleared.png")).toBeUndefined();
});

it("should let a later rule turn off `fetchPriority` alone", () => {
	expect(plain.href).toContain("plain.png");
	const link = findLink("plain.png");
	expect(link).toBeDefined();
	expect(link.rel).toBe("prefetch");
	expect(link.getAttribute("fetchpriority")).toBeFalsy();
});

it("should let a `webpackPreload: false` comment turn off the fontPreload default", () => {
	expect(findLink("comment-off.woff2")).toBeUndefined();
});

it("should let a `webpackPrefetch: false` comment turn off a rule", () => {
	expect(commentOff.href).toContain("comment-off.png");
	expect(findLink("comment-off.png")).toBeUndefined();
});

it("should let a `webpackFetchPriority: false` comment clear the priority alone", () => {
	expect(commentPlain.href).toContain("comment-plain.png");
	const link = findLink("comment-plain.png");
	expect(link).toBeDefined();
	expect(link.rel).toBe("prefetch");
	expect(link.getAttribute("fetchpriority")).toBeFalsy();
});
