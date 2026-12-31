"use strict";

const path = require("path");

const isDevelopment = process.argv.includes("--dev");
process.env.NODE_ENV = isDevelopment ? "development" : "production";

const express = require("express");
const { createRequestHandler } = require("expo-server/adapter/express");

const start = async () => {
	const app = express();
	app.disable("x-powered-by");
	if (isDevelopment) {
		let hot;
		await require("./build")({
			watch: true,
			ssr: true,
			onWatch({ compilers }) {
				const client = compilers.find(({ name }) => name === "client");
				hot = require("webpack-hot-middleware")(client, { log: false });
				app.use(hot);
			},
			onServerUpdate: ({ reload }) => hot.publish({ action: "server-update", reload })
		});
	}
	app.use(express.static(path.resolve(__dirname, "../dist/client"), { index: false }));
	app.use(createRequestHandler({ build: path.resolve(__dirname, "../dist/server"), isDevelopment }));
	const port = process.env.PORT || 3000;
	app.listen(port, () => console.log(`http://localhost:${port}`));
};

start();
