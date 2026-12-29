/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `print` and `console`, which write through the host.
 */

const { defineGlobal } = require("./define");

const print = (...values) => {
	let text = "";
	for (let i = 0; i < values.length; i++) {
		if (i > 0) text += " ";
		text += typeof values[i] === "symbol" ? "Symbol()" : `${values[i]}`;
	}
	runtime.print(text);
};

// What a program that ends with an error writes of it.
runtime.DESCRIBE((error) =>
	runtime.isObject(error) && runtime.classOf(error) !== 3
		? "[object Object]"
		: typeof error === "symbol"
			? "Symbol()"
			: `${error}`
);

defineGlobal("print", print);
defineGlobal("console", { log: print });

// What Node.js calls `globalThis`, beside the name the language gives it.
defineGlobal("global", runtime.GLOBAL_OBJECT());
