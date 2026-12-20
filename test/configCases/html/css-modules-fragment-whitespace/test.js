"use strict";

const fs = require("fs");
const path = require("path");

/**
 * Reads an emitted HTML fixture file from the output directory.
 * @param {string} name file name
 * @returns {string} file contents
 */
const read = (name) =>
	fs.readFileSync(path.resolve(__dirname, name), "utf-8");

it("should scope fragment links with leading or trailing ASCII whitespace", () => {
	const about = read("about.html");
	expect(about).toContain('<h1 id="scoped-hero">Hi</h1>');
	expect(about).toContain('<a href=" #scoped-hero">lead</a>');
	expect(about).toContain('<a href="#scoped-hero ">trail</a>');
	expect(about).toContain('<a href=" #scoped-hero ">both</a>');
	expect(about).toContain('<a href="\t&#10; #scoped-hero \f&#13;">ascii</a>');
	expect(about).toContain('<a href=" #scoped-hero">entity-lead</a>');
	expect(about).toContain('<a href="#scoped-hero ">entity-trail</a>');
	expect(about).toContain('<a href=" #scoped-hero ">unquoted-entity</a>');
	expect(about).toContain('<a href="about.html#scoped-hero ">self-trail</a>');
	expect(about).toContain('<a href=" about.html#scoped-hero ">self-both</a>');
	expect(about).toContain(
		'<a href="&#32;about.html#scoped-hero ">self-entity-lead</a>'
	);
	expect(about).toContain(
		'<a href="&#9;&#10;about.html#scoped-hero ">self-entity-both</a>'
	);
	expect(about).toContain(
		'<a href="&Tab;about.html#scoped-hero ">self-named-entity</a>'
	);
	expect(about).toContain(
		'<a href="&#32;about.html#scoped-hero ">self-entity-hash</a>'
	);
	expect(about).toContain(
		"<a href=about.html#scoped-hero&#32;>self-unquoted-trail</a>"
	);
	expect(about).toContain(
		"<a href=&#32;about.html#scoped-hero&#32;>self-unquoted-entity-both</a>"
	);
	expect(about).toContain('<use href=" #scoped-icon " />');
	expect(about).toContain('<use xlink:href=" #scoped-icon " />');

	// Non-ASCII whitespace and empty fragments remain untouched.
	expect(about).toContain('<a href="&#160;#hero">nbsp</a>');
	expect(about).toContain('<a href=" # ">empty</a>');
	expect(about).toContain('<a href="about.html# ">self-empty</a>');
	expect(about).toContain('<a href="about.html/#hero ">trailing-slash</a>');
	expect(about).toContain(
		'<a href="&#32;about.html/#hero ">entity-trailing-slash</a>'
	);
});

it("should not duplicate edits on index.html when whitespace precedes a fragment", () => {
	const index = read("index.html");
	expect(index).toContain('<h1 id="scoped-hero">Home</h1>');
	expect(index).toContain('<a href=" #scoped-hero ">index-both</a>');
	expect(index).toContain('<a href="index.html#scoped-hero ">index-self</a>');
	expect(index).toContain('<a href="./#scoped-hero ">index-dot</a>');
	expect(index).toContain('<a href="&#32;./#scoped-hero ">index-entity-dot</a>');
	expect(index).toContain(
		'<a href="index.html/#hero ">index-trailing-slash</a>'
	);
	expect(index).toContain('<a href=" # ">index-empty</a>');
});

it("should scope whitespace-padded fragments on the rescan path", () => {
	const rescan = read("rescan.html");
	expect(rescan).toContain('<h1 id="scoped-hero">Rescan</h1>');
	expect(rescan).toContain('<a href=" #scoped-hero ">rescan-both</a>');
	expect(rescan).toContain('<a href=" #scoped-hero">rescan-entity</a>');
	expect(rescan).toContain(
		'<a href="rescan.html#scoped-hero ">rescan-self</a>'
	);
	expect(rescan).toContain(
		'<a href="&#32;rescan.html#scoped-hero ">rescan-entity-self</a>'
	);
});

it("should preserve base-href deferral for whitespace-padded fragments", () => {
	const remote = read("base-remote.html");
	expect(remote).toContain('<h1 id="scoped-hero">Remote</h1>');
	expect(remote).toContain('<a href=" #hero ">remote-both</a>');

	const local = read("base-local.html");
	expect(local).toContain('<h1 id="scoped-hero">Local</h1>');
	expect(local).toContain('<a href=" #scoped-hero ">local-both</a>');
});
