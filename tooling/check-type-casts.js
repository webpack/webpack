/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// Runs both JSDoc cast checks over one TypeScript program: building it takes
// most of each check's time.
//
//   node tooling/check-type-casts.js          # fail listing offending casts
//   node tooling/check-type-casts.js --write  # remove or move them

const { write } = require("./argv");
const { forgetSharedTypeScriptPrograms } = require("./typescript-program");

require("./check-redundant-type-assertions");

// `--write` may have changed files the shared program read
if (write) forgetSharedTypeScriptPrograms();

require("./check-declaration-type-casts");
