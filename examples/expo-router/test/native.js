"use strict";

// Builds the iOS and Android bundles with Metro and asks the server they come with for the
// server components, the way the app does. It doesn't run the app itself.
const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const { after, before, describe, it } = require("node:test");
const express = require("express");
const { createRequestHandler } = require("expo-server/adapter/express");

const root = path.resolve(__dirname, "..");
const output = path.join(root, "dist/native-test");

const readBundles = (directory) =>
	fs
		.readdirSync(directory, { recursive: true })
		.filter((name) => name.endsWith(".js"))
		.map((name) => fs.readFileSync(path.join(directory, name), "utf8"));

describe("native", () => {
	let server;
	let base;

	before(async () => {
		const args = ["expo", "export", "--no-bytecode", "--output-dir", output];
		const { status, stdout, stderr } = spawnSync(
			"npx",
			[...args, "--platform", "ios", "--platform", "android"],
			{ cwd: root, env: { ...process.env, CI: "1", NODE_ENV: "production" }, encoding: "utf8" }
		);
		assert.equal(status, 0, `${stdout}${stderr}`);
		const app = express();
		app.use(createRequestHandler({ build: path.join(output, "server") }));
		await new Promise((resolve) => {
			server = app.listen(0, resolve);
		});
		base = `http://localhost:${server.address().port}`;
	});

	after(() => {
		if (server) server.close();
	});

	for (const platform of ["ios", "android"]) {
		const callAction = async (id, body) => {
			const response = await fetch(`${base}/_flight/${platform}/ACTION_${id}.txt`, {
				method: "POST",
				body,
				headers: { "content-type": "text/plain", "expo-platform": platform }
			});
			return { status: response.status, text: await response.text() };
		};

		it(`serves server component pages and layouts to ${platform}`, async () => {
			const post = await callAction("./app/(tabs)/posts/[id].tsx/default", '[{"id":"2"}]');
			assert.equal(post.status, 200, post.text);
			assert.match(post.text, /Rendered by Expo/);
			const feed = await callAction("./app/(tabs)/feed.tsx/default", "[{}]");
			assert.match(feed.text, /Bundled by webpack/);
			assert.match(feed.text, /LikeButton/);
			const layout = await callAction("./app/settings/_layout.tsx/default", "[{}]");
			assert.match(layout.text, /posts in the database/);
			assert.equal((await callAction("./actions/likes.ts/likePost", '["1"]')).status, 200);
		});

		it(`keeps server code out of the ${platform} bundle`, () => {
			const bundles = readBundles(path.join(output, "client/_expo/static/js", platform));
			assert.ok(bundles.length > 0);
			for (const source of bundles) assert.doesNotMatch(source, /SECRET_ROW|database of Node/);
			assert.ok(bundles.some((source) => source.includes("./app/(tabs)/feed.tsx#default")));
		});
	}
});
