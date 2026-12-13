import "./currency-import.js";
import "./theme.js";

it("keeps a write through a re-export when an ES module imports for side effects", () => {
	expect(require("./settings-import").currency).toBe("CZK");
	expect(require("./settings-theme").theme).toBe("dark");
});

it("keeps a write through a re-export when a require() statement loads it", () => {
	require("./currency-statement");
	expect(require("./settings-statement").currency).toBe("CZK");
});

it("keeps a write through a re-export when a bound require() reads another export", () => {
	const currency = require("./currency-bound");
	expect(currency.locale).toBe("en");
	expect(JSON.stringify(require("./settings-bound"))).toBe(
		'{"locale":"en","currency":"CZK"}'
	);
});

it("reads the written property through the re-exporting module", () => {
	expect(require("./currency-read").currency).toBe("CZK");
});

it("keeps Object.defineProperty on a re-exported object", () => {
	require("./currency-define");
	expect(require("./settings-define").currency).toBe("CZK");
});

it("keeps a nested write through a re-exported object", () => {
	require("./nested");
	expect(require("./settings-nested").nested.flag).toBe(true);
});

it("keeps a re-export written onto a re-exported object", () => {
	require("./currency-require");
	expect(require("./settings-require").extra).toBe("extra");
});

it("keeps the re-exported member a write lands on", () => {
	require("./member");
	expect(require("./settings-member").read()).toBe(true);
});

it("reads the old value in a compound write through a re-export", () => {
	require("./compound");
	expect(require("./settings-compound").read()).toBe(3);
});

it("overwrites an export another module reads through a re-export", () => {
	require("./overwrite");
	const { currency } = require("./settings-mangle");
	expect(currency).toBe("CZK");
});
