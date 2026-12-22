"use strict";

const fs = require("fs");
const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration } from "webpack" */

/** @type {Configuration[]} */
module.exports = [
	"request",
	"context",
	"resolve-options",
	"attributes",
	"replacement",
	"dynamic-rule"
].map((variant, index) => {
	// what a factory callback reads; a watched file, so a reused graph sees it change
	let mode = "first";
	return {
		mode: "development",
		cache: { type: "memory" },
		output: { filename: `bundle${index}.js`, clean: false },
		module: {
			unsafeCache: false,
			rules: [
				{ test: /(?:barrel|first|second)\.js$/, sideEffects: false },
				{ with: { variant: "second" }, use: path.join(__dirname, "loader.js") },
				...(variant === "dynamic-rule"
					? [
							{
								test: /first\.js$/,
								issuer: /barrel\.js$/,
								use: () =>
									mode === "second" ? [path.join(__dirname, "loader.js")] : []
							}
						]
					: [])
			]
		},
		plugins: [
			(compiler) => {
				if (variant === "replacement" || variant === "dynamic-rule") {
					const modeFile = path.join(compiler.context, "mode.txt");
					compiler.hooks.thisCompilation.tap("RetargetMode", (compilation) => {
						mode = fs.readFileSync(modeFile, "utf8").trim();
						compilation.fileDependencies.add(modeFile);
					});
				}
				if (variant === "replacement") {
					new compiler.webpack.NormalModuleReplacementPlugin(
						/first\.js$/,
						(data) => {
							if (
								mode === "second" &&
								data.contextInfo.issuer ===
									path.join(compiler.context, "barrel.js")
							) {
								data.request = "./second.js";
							}
						}
					).apply(compiler);
				}
				compiler.hooks.compilation.tap("RetargetDependency", (compilation) => {
					for (const name of /** @type {const} */ ([
						"succeedModule",
						"stillValidModule"
					])) {
						compilation.hooks[name].tap("RetargetDependency", (module) => {
							if (currentWatchStep.step !== "1") return;
							if (
								module.identifier() !== path.join(compiler.context, "barrel.js")
							) {
								return;
							}
							if (variant === "context") {
								module.context = path.join(compiler.context, "alternate");
								return;
							}
							if (variant === "resolve-options") {
								module.resolveOptions = {
									...module.resolveOptions,
									alias: {
										"./first.js": path.join(compiler.context, "second.js")
									}
								};
								return;
							}
							for (const dependency of module.dependencies) {
								if (
									"request" in dependency &&
									dependency.request === "./first.js"
								) {
									if (variant === "request") dependency.request = "./second.js";
									if (variant === "attributes" && "attributes" in dependency) {
										dependency.attributes = { variant: "second" };
									}
								}
							}
						});
					}
				});
			}
		]
	};
});
