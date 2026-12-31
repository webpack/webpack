"use strict";

const path = require("path");

const isDevelopment = process.argv.includes("--dev");
process.env.NODE_ENV = isDevelopment ? "development" : "production";

const express = require("express");
const { createRequestHandler } = require("expo-server/adapter/express");

const start = async () => {
	// Rebuilds on every change; reload the page to see it.
	if (isDevelopment) await require("./build")({ watch: true, ssr: true });
	const app = express();
	app.disable("x-powered-by");
	app.use(express.static(path.resolve(__dirname, "../dist/client"), { index: false }));
	app.use(createRequestHandler({ build: path.resolve(__dirname, "../dist/server"), isDevelopment }));
	const port = process.env.PORT || 3000;
	app.listen(port, () => console.log(`http://localhost:${port}`));
};

start();
