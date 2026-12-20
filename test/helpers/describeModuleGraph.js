"use strict";

/** @import { AsyncDependenciesBlock, Compilation, Module } from "../../" */

/**
 * Describes where each dependency of each module resolved, keyed by module.
 * Two builds of one project must describe the same graph, whatever order they read files in.
 * @param {Compilation} compilation compilation whose make graph to describe
 * @returns {Record<string, string>} each module's dependencies and their resolved modules
 */
const describeModuleGraph = (compilation) => {
	const { moduleGraph, requestShortener } = compilation;
	/** @type {Record<string, string>} */
	const graph = {};
	for (const module of compilation.modules) {
		/** @type {string[]} */
		const lines = [];
		/** @type {(Module | AsyncDependenciesBlock)[]} */
		const blocks = [module];
		for (const block of blocks) {
			for (const dependency of block.dependencies) {
				const target = moduleGraph.getModule(dependency);
				lines.push(
					`${dependency.type} -> ${
						target ? target.readableIdentifier(requestShortener) : "none"
					}`
				);
			}
			blocks.push(...block.blocks);
		}
		graph[module.readableIdentifier(requestShortener)] = lines.join("\n");
	}
	return graph;
};

module.exports = describeModuleGraph;
