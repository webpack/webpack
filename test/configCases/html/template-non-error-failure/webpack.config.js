"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
module.exports = [
	{
		target: "web",
		module: {
			parser: {
				html: {
					template() {
						// eslint-disable-next-line no-throw-literal
						throw null;
					}
				}
			}
		},
		experiments: { html: true }
	},
	{
		target: "web",
		module: {
			parser: {
				html: {
					template: () => Promise.reject()
				}
			}
		},
		experiments: { html: true }
	},
	{
		target: "web",
		module: {
			parser: {
				html: {
					template: () => Promise.reject(Symbol("reason"))
				}
			}
		},
		experiments: { html: true }
	},
	{
		target: "web",
		module: {
			parser: {
				html: {
					template: () => Promise.reject(Object.create(null))
				}
			}
		},
		experiments: { html: true }
	}
];
