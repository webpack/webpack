/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const path = require("path");
const { root } = require("./argv");

/**
 * Opens, with TypeScript 7.1's API, the projects `tsconfig.json` files of the
 * repository describe.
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
		// A config error leaves the file list empty or the options half-read, so
		// the project would be built over nothing and report a clean run.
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

module.exports.openTypeScript7Projects = openTypeScript7Projects;
