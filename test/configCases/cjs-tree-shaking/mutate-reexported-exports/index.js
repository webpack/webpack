import "./currency?esm";
import "./theme?esm";
import esmSettings from "./settings?esm";
import { currency as esmCurrency } from "./currency?esm-read";
import { settings as esmThemeSettings } from "./theme?esm-read";
import esmReadSettings from "./settings?esm-read";

it("preserves property mutations after `module.exports = require(...)` with bare require()", () => {
	require("./currency?bare");
	expect(require("./settings?bare")).toEqual({
		locale: "en",
		nested: { a: 1 },
		currency: "CZK"
	});
});

it("preserves property mutations after `module.exports = require(...)` when another property is read", () => {
	const currency = require("./currency?bound");
	expect(currency.locale).toBe("en");
	expect(require("./settings?bound").currency).toBe("CZK");
});

it("preserves property mutations on `exports.x = require(...)` with bare require()", () => {
	require("./theme?bare");
	expect(require("./settings?bare").theme).toBe("dark");
});

it("preserves property mutations after ESM side-effect and named imports", () => {
	expect(esmSettings.currency).toBe("CZK");
	expect(esmSettings.theme).toBe("dark");
	expect(esmCurrency).toBe("CZK");
	expect(esmThemeSettings.theme).toBe("dark");
	expect(esmReadSettings.currency).toBe("CZK");
	expect(esmReadSettings.theme).toBe("dark");
});

it("preserves property mutations when re-exporting via a required binding", () => {
	require("./binding-whole");
	expect(require("./settings?binding-whole").currency).toBe("CZK");
	require("./binding-prop");
	expect(require("./settings?binding-prop").theme).toBe("dark");
});

it("preserves Object.defineProperty mutations and descriptors on re-exports", () => {
	require("./define-whole");
	expect(require("./settings?define-whole").currency).toBe("CZK");
	require("./define-prop");
	expect(require("./settings?define-prop").theme).toBe("dark");
});

it("preserves property mutations on nested member re-exports", () => {
	require("./nested-id");
	expect(require("./settings?nested-id").nested).toEqual({
		a: 1,
		theme: "dark"
	});
});

it("preserves re-exported property assignments onto a re-exported object", () => {
	require("./reexport-member");
	expect(require("./settings?reexport-member").extra).toEqual({ ok: true });
});

it("preserves mutations performed from functions declared before the re-export", () => {
	require("./hoisted");
	expect(require("./settings?hoisted").fromFn).toBe(1);
});

it("keeps side-effect-free re-export targets active when their properties are mutated", () => {
	require("./sef-prop");
	expect(require("./sef-settings.cjs")).toEqual({
		locale: "en",
		theme: "dark"
	});
});
