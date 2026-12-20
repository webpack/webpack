import { calls } from "./state.js";
import "./modules/then.js?weak";
import "./modules/then.js?context-weak";
import "./modules/then.js";

const name = String("then");

it("should call then with its namespace when no exports are referenced", () => {
	const count = calls.length;
	return import("./modules/then.js?lazy").then(({}) => {
		expect(calls.slice(count)).toEqual(["receiver"]);
	});
});

it("should preserve the then receiver for partial export references", () =>
	import("./modules/then.js?partial").then(({ value }) => {
		expect(value).toBe("assimilated receiver");
	}));

it("should preserve then and its receiver for eager imports", () => {
	const count = calls.length;
	return import(/* webpackMode: "eager" */ "./modules/then.js?eager").then(
		({}) => {
			expect(calls.slice(count)).toEqual(["receiver"]);
		}
	);
});

it("should preserve then and its receiver for weak imports", () => {
	const count = calls.length;
	return import(/* webpackMode: "weak" */ "./modules/then.js?weak").then(({}) => {
		expect(calls.slice(count)).toEqual(["receiver"]);
	});
});

it("should preserve then and its receiver for lazy contexts", () => {
	const count = calls.length;
	return import(`./modules/${name}.js?context-lazy`).then(({}) => {
		expect(calls.slice(count)).toEqual(["receiver"]);
	});
});

it("should preserve then and its receiver for lazy-once contexts", () =>
	import(
		/* webpackMode: "lazy-once" */ `./modules/${name}.js?context-lazy-once`
	).then(({ value }) => {
		expect(value).toBe("assimilated receiver");
	}));

it("should preserve then and its receiver for eager contexts", () =>
	import(/* webpackMode: "eager" */ `./modules/${name}.js?context-eager`).then(
		({ value }) => {
			expect(value).toBe("assimilated receiver");
		}
	));

it("should preserve then and its receiver for weak contexts", () =>
	import(/* webpackMode: "weak" */ `./modules/${name}.js?context-weak`).then(
		({ value }) => {
			expect(value).toBe("assimilated receiver");
		}
	));

it("should preserve a then export that cannot be determined statically", () =>
	import("./modules/unknown.js?unknown").then(({ value }) => {
		expect(value).toBe("assimilated unknown receiver");
	}));

it("should preserve an unknown then export in a context", () => {
	const name = String("unknown");
	return import(`./modules/${name}.js?context-unknown`).then(({ value }) => {
		expect(value).toBe("assimilated unknown receiver");
	});
});

it("should still remove unused exports when then is absent", () =>
	import("./modules/plain.js?plain").then(({ used }) => {
		expect(used).toBe(false);
	}));

it("should still remove unused exports in contexts without then", () => {
	const name = String("plain");
	return import(`./modules/${name}.js?context-plain`).then(({ used }) => {
		expect(used).toBe(false);
	});
});

it("should preserve then and its receiver for lazy globs", async () => {
	const modules = import.meta.glob("./modules/*.js", {
		import: "value",
		query: "?glob"
	});
	expect(await modules["./modules/then.js"]()).toBe("assimilated receiver");
});

it("should still remove then from a synchronous require context", () => {
	const { value, thenUsed } = require(`./modules/${name}.js?sync`);
	expect(value).toBe("receiver");
	expect(thenUsed).toBe(false);
});

it("should still remove then from a synchronous weak context", () => {
	const context = import.meta.webpackContext("./modules", {
		mode: "weak",
		regExp: /then\.js$/,
		exports: [["value"], ["thenUsed"]]
	});
	const { value, thenUsed } = context("./then.js");
	expect(value).toBe("receiver");
	expect(thenUsed).toBe(false);
});

it("should not call then on a deferred namespace", () => {
	const count = calls.length;
	return import.defer("./modules/then.js?defer").then(({}) => {
		expect(calls.length).toBe(count);
	});
});

it("should not call then on a deferred context namespace", () => {
	const count = calls.length;
	return import.defer(`./modules/${name}.js?context-defer`).then(({}) => {
		expect(calls.length).toBe(count);
	});
});

it("should call then when a deferred import evaluates an async module", () =>
	import.defer("./modules/async.js?async-defer").then(({ value }) => {
		expect(value).toBe("assimilated async receiver");
	}));

it("should call then when a deferred context evaluates an async module", () => {
	const name = String("async");
	return import.defer(`./modules/${name}.js?context-async-defer`).then(
		({ value }) => {
			expect(value).toBe("assimilated async receiver");
		}
	);
});
