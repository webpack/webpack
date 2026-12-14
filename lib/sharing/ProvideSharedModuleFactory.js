/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra and Zackary Jackson @ScriptedAlchemy
*/

"use strict";

const ModuleFactory = require("../module/ModuleFactory");
const ProvideSharedModule = require("./ProvideSharedModule");

/**
 * @import {
 * 	ModuleFactoryCallback,
 * 	ModuleFactoryCreateData
 * } from "../module/ModuleFactory.js"
 */
/** @import ProvideSharedDependency from "./ProvideSharedDependency.js" */

class ProvideSharedModuleFactory extends ModuleFactory {
	/**
	 * Processes the provided data.
	 * @param {ModuleFactoryCreateData} data data object
	 * @param {ModuleFactoryCallback} callback callback
	 * @returns {void}
	 */
	create(data, callback) {
		const dep =
			/** @type {ProvideSharedDependency} */
			(data.dependencies[0]);
		callback(null, {
			module: new ProvideSharedModule(
				dep.shareScope,
				dep.name,
				dep.version,
				dep.request,
				dep.eager,
				dep.layer
			)
		});
	}
}

module.exports = ProvideSharedModuleFactory;
