"use strict";

const path = require("path");

/**
 * @param {string} path path
 * @returns {string} subPath
 */
const getSubPath = (path) => {
	let subPath = "";
	const lastSlash = path.lastIndexOf("/");
	let firstSlash = path.indexOf("/");
	if (lastSlash !== -1 && firstSlash !== lastSlash) {
		if (firstSlash !== -1) {
			let next = path.indexOf("/", firstSlash + 1);
			let dir = path.slice(firstSlash + 1, next);

			while (dir === ".") {
				firstSlash = next;
				next = path.indexOf("/", firstSlash + 1);
				dir = path.slice(firstSlash + 1, next);
			}
		}
		subPath = path.slice(firstSlash + 1, lastSlash + 1);
	}
	return subPath;
};

/**
 * @param {string} path path
 * @returns {boolean} whether path is a relative path
 */
const isRelativePath = (path) => /^\.\.?\//.test(path);

/**
 * Decodes the percent escapes of a URL path, as a server does before reading the file.
 * @param {string} url url or url path
 * @returns {string} the decoded url, or the url as written when it is malformed
 */
const decodeUrlPath = (url) => {
	try {
		return decodeURIComponent(url);
	} catch (_err) {
		return url;
	}
};

/**
 * The file path a server reads for a URL path: cut at its query or fragment,
 * then percent-decoded, so the harness finds exactly the files a server would.
 * @param {string} url url path, maybe with a query or fragment
 * @returns {string} the decoded file path
 */
const toServedPath = (url) => {
	const end = url.search(/[?#]/);
	return decodeUrlPath(end === -1 ? url : url.slice(0, end));
};

/**
 * @param {string} url url
 * @returns {string} relative path
 */
const urlToRelativePath = (url) => {
	if (url.startsWith("https://test.cases/path/")) url = url.slice(24);
	else if (url.startsWith("https://test.cases/")) url = url.slice(19);
	return `./${toServedPath(url)}`;
};

/**
 * @param {string} url url
 * @param {string} outputDirectory outputDirectory
 * @returns {string} absolute path
 */
const urlToPath = (url, outputDirectory) =>
	path.resolve(outputDirectory, urlToRelativePath(url));

/**
 * @returns {number[]} version arr
 */
const getNodeVersion = () => process.versions.node.split(".").map(Number);

const ESModuleStatus = Object.freeze({
	Unlinked: "unlinked",
	Linked: "linked",
	Evaluated: "evaluated",
	/**
	 * Present in `module.linkingStatus`
	 * Compatible with Node.js v10
	 * https://nodejs.org/docs/latest-v10.x/api/vm.html#vm_module_status
	 */
	Uninstantiated: "uninstantiated"
});

module.exports = {
	ESModuleStatus,
	getNodeVersion,
	getSubPath,
	isRelativePath,
	decodeUrlPath,
	toServedPath,
	urlToPath,
	urlToRelativePath
};
