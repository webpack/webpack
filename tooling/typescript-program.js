/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const path = require("path");
const { root } = require("./argv");

/** @import * as ts from "typescript" */

/**
 * @param {ts.Diagnostic} diagnostic info
 * @returns {void}
 */
const printDiagnostic = (diagnostic) => {
	const ts = require("typescript");

	if (diagnostic.file && typeof diagnostic.start === "number") {
		const { line, character } = diagnostic.file.getLineAndCharacterOfPosition(
			diagnostic.start
		);
		const message = ts.flattenDiagnosticMessageText(
			diagnostic.messageText,
			"\n"
		);
		console.error(
			`${diagnostic.file.fileName} (${line + 1},${character + 1}): ${message}`
		);
	} else {
		console.error(
			ts.flattenDiagnosticMessageText(diagnostic.messageText, "\n")
		);
	}
};

/**
 * Builds the program one `tsconfig.json` of the repository describes.
 * @param {string} configName the config's filename, relative to the root
 * @returns {ts.Program} the program over every file that config includes
 */
const createTypeScriptProgram = (configName) => {
	const ts = require("typescript");

	const configPath = path.resolve(root, configName);
	const configContent = ts.sys.readFile(configPath);
	if (!configContent) {
		throw new Error(`Empty config file ${configPath}`);
	}
	const configJsonFile = ts.parseJsonText(configPath, configContent);
	const { fileNames, errors, options } =
		ts.parseJsonSourceFileConfigFileContent(configJsonFile, ts.sys, root, {
			noEmit: true
		});
	// A config error leaves `fileNames` empty or the options half-read, so the
	// program would be built over nothing and report a clean run
	if (errors.length > 0) {
		for (const error of errors) {
			printDiagnostic(error);
		}
		throw new Error(`Unable to read ${configPath}`);
	}
	return ts.createProgram(fileNames, options);
};

/**
 * Opens, with TypeScript 7.1's API, the projects `tsconfig.json` files of the
 * repository describe, as `createTypeScriptProgram` builds them with TypeScript 6.
 * TODO when every tooling script runs on TypeScript 7.1: replace `createTypeScriptProgram` with this.
 * @param {import("typescript7/sync").API} api a TypeScript 7.1 API client
 * @param {string[]} configNames the configs' filenames, relative to the root
 * @returns {import("typescript7/sync").Project[]} one project per config, each with its program and checker
 */
const openTypeScript7Projects = (api, configNames) => {
	const { flattenDiagnosticMessage } = require("typescript7/sync");

	const configPaths = configNames.map((configName) =>
		path.resolve(root, configName)
	);
	for (const configPath of configPaths) {
		const { errors } = api.parseConfigFile(configPath);
		// As above: a config error would build the project over nothing.
		if (errors.length > 0) {
			for (const error of errors) {
				const message = flattenDiagnosticMessage(error, "\n");
				const position = error.startPosition;
				console.error(
					error.fileName && position
						? `${error.fileName} (${position.line + 1},${position.character + 1}): ${message}`
						: message
				);
			}
			throw new Error(`Unable to read ${configPath}`);
		}
	}
	const snapshot = api.createSnapshot({ openProjects: configPaths });
	return configPaths.map((configPath) => {
		const project = snapshot.getConfiguredProject(configPath);
		if (!project) throw new Error(`Unable to open ${configPath}`);
		return project;
	});
};

createTypeScriptProgram.printDiagnostic = printDiagnostic;
createTypeScriptProgram.openTypeScript7Projects = openTypeScript7Projects;

module.exports = createTypeScriptProgram;
