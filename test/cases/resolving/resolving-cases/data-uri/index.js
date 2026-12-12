it("data-uri: should require js module from base64 data-uri", function () {
	const mod = require("data:text/javascript;charset=utf-8;base64,ZXhwb3J0IGNvbnN0IG51bWJlciA9IDQyOwpleHBvcnQgZnVuY3Rpb24gZm4oKSB7CiAgcmV0dXJuICJIZWxsbyB3b3JsZCI7Cn0=");
	expect(mod.number).toBe(42);
	expect(mod.fn()).toBe("Hello world");
});

it("data-uri: should require js module from ascii data-uri", function () {
	const mod = require('data:application/node;charset=utf-8,module.exports={number:42,fn:()=>"Hello world"}');
	expect(mod.number).toBe(42);
	expect(mod.fn()).toBe("Hello world");
});

it("data-uri: should require js module from utf-8 percent-encoded data-uri", function () {
	const mod = require(
		'data:application/node;charset=utf-8,module.exports={text:"caf%C3%A9 %E2%98%95",emoji:"%F0%9F%98%80"}'
	);
	expect(mod.text).toBe("café ☕");
	expect(mod.emoji).toBe("😀");
});

it("data-uri: should keep the raw body of a non-percent-encoded data-uri", function () {
	// A bare `%` starts no escape, so it is kept as written.
	const mod = require('data:application/node,module.exports={pct:"100%"}');
	expect(mod.pct).toBe("100%");
});

it("data-uri: should decode the valid escapes next to a bare %", function () {
	const mod = require(
		'data:application/node,module.exports={text:%22a%20b%22,pct:7%5,done:"100%25%20done%"}'
	);
	expect(mod.text).toBe("a b");
	expect(mod.pct).toBe(2);
	expect(mod.done).toBe("100% done%");
});

it("data-uri: should import js module from base64 data-uri", function () {
	const mod = require("./module-with-imports");
	expect(mod.number).toBe(42);
	expect(mod.fn()).toBe("Hello world");
});

it("data-uri: should require json module from base64 data-uri", function () {
	const mod = require("DATA:application/json;charset=utf-8;base64,ewogICJpdCI6ICJ3b3JrcyIsCiAgIm51bWJlciI6IDQyCn0K");
	expect(mod.it).toBe("works");
	expect(mod.number).toBe(42);
});

it("data-uri: should decode escaped base64 padding in a JSON module", () => {
	expect(require("data:application/json;base64,NDI%3D")).toBe(42);
});

it("data-uri: should preserve an unchanged escaped base64 URL", () => {
	const url = new URL("data:application/octet-stream;base64,%2B%2F8%3D", import.meta.url);
	expect(url.href).toBe("data:application/octet-stream;base64,%2B%2F8%3D");
});
