"use strict";

const REDECLARATIONS = 20000;

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function loader() {
	return [
		'import { count } from "./dep";',
		...Array.from({ length: REDECLARATIONS }, () => "var x = count();"),
		`export const expected = ${REDECLARATIONS};`
	].join("\n");
};
