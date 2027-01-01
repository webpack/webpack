"use strict";

const path = require("path");
const {
	experiments: {
		schemes: { HttpUriPlugin }
	}
} = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
const base = {
	mode: "development",
	module: {
		rules: [
			{
				test: /\.css$/,
				loader: "./loaders/css-loader"
			},
			{
				test: /\.md$/,
				loader: "./loaders/md-loader"
			},
			{
				test: /\.txt$/,
				dependency: { not: "url" },
				type: "asset/source"
			},
			{
				test: /LICENSE$/,
				dependency: { not: "url" },
				type: "asset/source"
			}
		]
	}
};

const frozen = true;
const allowedUris = ["http://localhost:9990/"];

/** @type {(env: Env, options: TestOptions) => Configuration[]} */
module.exports = (env, { testPath }) => [
	{
		name: "frozen-verify",
		...base,
		plugins: [
			new HttpUriPlugin({
				allowedUris,
				upgrade: true,
				frozen
			})
		]
	},
	{
		name: "dev-defaults",
		...base,
		plugins: [
			new HttpUriPlugin({
				allowedUris,
				// written at run time, so each config suite keeps its own
				lockfileLocation: path.join(testPath, "dev-defaults.webpack.lock"),
				cacheLocation: path.join(__dirname, "dev-defaults.webpack.lock.data"),
				upgrade: false,
				frozen: false
			})
		]
	},
	{
		name: "prod-defaults",
		...base,
		plugins: [
			new HttpUriPlugin({
				allowedUris,
				upgrade: false,
				frozen
			})
		]
	},
	{
		name: "no-cache",
		...base,
		plugins: [
			new HttpUriPlugin({
				allowedUris,
				cacheLocation: false,
				frozen
			})
		]
	},
	{
		name: "errors",
		...base,
		entry: "./index.errors.js",
		plugins: [
			new HttpUriPlugin({
				allowedUris,
				upgrade: true,
				frozen: true
			})
		]
	},
	{
		name: "security-userinfo-bypass",
		...base,
		entry: "./index.security.js",
		plugins: [
			new HttpUriPlugin({
				allowedUris,
				upgrade: false,
				frozen: false
			})
		]
	},
	{
		name: "encoding-case",
		...base,
		entry: "./index.encoding-case.js",
		plugins: [
			new HttpUriPlugin({
				allowedUris,
				lockfileLocation: path.join(testPath, "encoding-case.webpack.lock"),
				cacheLocation: false,
				upgrade: false,
				frozen: false
			})
		]
	},
	{
		name: "decompression-errors",
		...base,
		entry: "./index.decompression-errors.js",
		plugins: [
			new HttpUriPlugin({
				allowedUris,
				lockfileLocation: path.join(
					testPath,
					"decompression-errors.webpack.lock"
				),
				cacheLocation: false,
				upgrade: false,
				frozen: false
			})
		]
	},
	{
		name: "locked-redirect-policy",
		...base,
		entry: "./index.locked-redirect-policy.js",
		plugins: [
			new HttpUriPlugin({
				// the locked redirect target, resolve.js, is not allowed any more
				allowedUris: ["http://localhost:9990/resolve.js?redirect"],
				lockfileLocation: path.join(__dirname, "prod-defaults.webpack.lock"),
				cacheLocation: path.join(__dirname, "prod-defaults.webpack.lock.data"),
				upgrade: false,
				frozen: true
			})
		]
	},
	{
		name: "proxy",
		...base,
		entry: "./index.proxy.js",
		plugins: [
			new HttpUriPlugin({
				// nothing listens on this port: only the proxy reaches the server
				allowedUris: ["http://localhost:9994/", "http://default-port.test/"],
				proxy: "http://localhost:9990",
				lockfileLocation: path.join(testPath, "proxy.webpack.lock"),
				cacheLocation: false,
				upgrade: false,
				frozen: false
			})
		]
	},
	{
		name: "proxy-login",
		...base,
		entry: "./index.proxy-login.js",
		plugins: [
			new HttpUriPlugin({
				allowedUris: ["http://login.test/"],
				proxy: "http://us%40er:pa%3Ass@localhost:9990",
				lockfileLocation: path.join(testPath, "proxy-login.webpack.lock"),
				cacheLocation: false,
				upgrade: false,
				frozen: false
			})
		]
	},
	{
		name: "proxy-errors",
		...base,
		entry: "./index.proxy-errors.js",
		plugins: [
			new HttpUriPlugin({
				allowedUris: ["http://login.test/", "https://default-port.test/"],
				// the lone `%` is not percent-encoding
				proxy: "http://user:100%@localhost:9990",
				lockfileLocation: path.join(testPath, "proxy-errors.webpack.lock"),
				cacheLocation: false,
				upgrade: false,
				frozen: false
			})
		]
	},
	{
		name: "proxy-unreachable",
		...base,
		entry: "./index.proxy-unreachable.js",
		plugins: [
			new HttpUriPlugin({
				allowedUris,
				// nothing listens on this port
				proxy: "http://user:secret@localhost:9994",
				lockfileLocation: path.join(testPath, "proxy-unreachable.webpack.lock"),
				cacheLocation: false,
				upgrade: false,
				frozen: false
			})
		]
	},
	{
		name: "proxy-https-login",
		...base,
		entry: "./index.proxy-https-login.js",
		plugins: [
			new HttpUriPlugin({
				allowedUris: ["http://login.test/"],
				proxy: "https://us%40er:pa%3Ass@localhost:9990",
				lockfileLocation: path.join(testPath, "proxy-https-login.webpack.lock"),
				cacheLocation: false,
				upgrade: false,
				frozen: false
			})
		]
	},
	{
		name: "not-modified",
		...base,
		entry: "./index.not-modified.js",
		plugins: [
			new HttpUriPlugin({
				allowedUris,
				lockfileLocation: path.join(testPath, "not-modified.webpack.lock"),
				cacheLocation: false,
				upgrade: false,
				frozen: false
			})
		]
	},
	{
		name: "locked-content-changed",
		...base,
		entry: "./index.locked-content-changed.js",
		plugins: [
			new HttpUriPlugin({
				allowedUris,
				// locks content other than the server sends now
				lockfileLocation: path.join(
					__dirname,
					"locked-content-changed.webpack.lock"
				),
				cacheLocation: false,
				upgrade: false,
				frozen: false
			})
		]
	},
	{
		name: "max-size",
		...base,
		entry: "./index.max-size.js",
		plugins: [
			new HttpUriPlugin({
				allowedUris,
				lockfileLocation: path.join(testPath, "max-size.webpack.lock"),
				cacheLocation: false,
				upgrade: true,
				frozen: false,
				// repeat.js is 2020 bytes, 54 gzipped; resolve.js is 40
				maxSize: 1000
			})
		]
	}
];
