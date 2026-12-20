/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// Which TypeScript a tooling script's compiler API calls run on while the
// scripts move to TypeScript 7.1 one at a time: `WEBPACK_TOOLING_TYPESCRIPT=7`
// picks 7.1, anything else 6. TODO when every script runs on 7.1: remove this.

module.exports.useTypeScript7 = process.env.WEBPACK_TOOLING_TYPESCRIPT === "7";
