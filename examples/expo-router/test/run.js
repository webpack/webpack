"use strict";

// Builds the example in every mode and checks it over HTTP and in Chromium.
const assert = require("node:assert/strict");
const { spawn, spawnSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const { after, before, describe, it } = require("node:test");
const { chromium } = require("playwright");

const root = path.resolve(__dirname, "..");
const PORT = process.env.PORT || "3100";
const base = `http://localhost:${PORT}`;
const flight = { "content-type": "text/plain", "expo-platform": "web" };

const env = { ...process.env, PORT };
delete env.NODE_ENV;

const get = async (url, options) => {
	const response = await fetch(base + url, { redirect: "manual", ...options });
	return { status: response.status, headers: response.headers, text: await response.text() };
};

const callAction = (id, body, headers) =>
	get(`/_flight/web/ACTION_${id}.txt`, { method: "POST", body, headers: { ...flight, ...headers } });

const startServer = (args) =>
	new Promise((resolve, reject) => {
		const server = spawn(process.execPath, ["scripts/server.js", ...args], { cwd: root, env });
		let output = "";
		const onData = (data) => {
			output += data;
			if (output.includes(base)) resolve(server);
		};
		server.stdout.on("data", onData);
		server.stderr.on("data", onData);
		server.on("exit", (code) => reject(new Error(`The server stopped (${code}):\n${output}`)));
	});

/** Changes a source file until `restore` puts it back. */
const edits = new Map();
const edit = (file, from, to) => {
	const absolute = path.join(root, file);
	const source = fs.readFileSync(absolute, "utf8");
	assert.ok(source.includes(from), `"${from}" is not in ${file}`);
	if (!edits.has(absolute)) edits.set(absolute, source);
	fs.writeFileSync(absolute, source.replace(from, to));
};
const restore = () => {
	for (const [file, source] of edits) fs.writeFileSync(file, source);
	edits.clear();
};
process.on("exit", restore);
for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => process.exit(1));

/** Clicks once React listens: a click before hydration does nothing. */
const click = async (page, testId) => {
	await page.waitForFunction((id) => {
		const element = document.querySelector(`[data-testid="${id}"]`);
		return element && Object.keys(element).some((key) => key.startsWith("__reactProps"));
	}, testId);
	await page.getByTestId(testId).click();
};

for (const mode of ["static", "ssr", "development"]) {
	describe(mode, () => {
		let server;
		let browser;
		let page;
		let errors;
		let requests;

		before(async () => {
			if (mode !== "development") {
				const args = ["scripts/build.js", ...(mode === "ssr" ? ["--ssr"] : [])];
				const { status, stdout, stderr } = spawnSync(process.execPath, args, { cwd: root, env });
				assert.equal(status, 0, `${stdout}${stderr}`);
			}
			server = await startServer(mode === "development" ? ["--dev"] : []);
			browser = await chromium.launch();
			page = await browser.newPage();
			page.setDefaultTimeout(10000);
			errors = [];
			requests = [];
			page.on("pageerror", (error) => errors.push(error.stack));
			page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
			page.on("request", (request) =>
				requests.push(`${request.method()} ${request.url().slice(base.length)}`)
			);
		});

		after(async () => {
			restore();
			if (browser) await browser.close();
			if (server) server.kill();
		});

		it("renders pages, metadata and static parameters", async () => {
			assert.match((await get("/")).text, /name="generator" content="webpack"/);
			const { text } = await get("/posts/1");
			assert.match(text, /<title>Post 1<\/title>/);
			assert.match(text, /Bundled by webpack/);
			assert.equal((await get("/posts/7")).status, 200);
			const file = path.join(root, "dist/server/(tabs)/posts/1.html");
			assert.equal(fs.existsSync(file), mode === "static");
		});

		it("runs server component pages with the route parameters", async () => {
			// a static build has a file for 1 and 2 and renders the others on request
			for (const id of ["1", "2", "7"]) {
				const { text } = await get(`/posts/${id}`);
				assert.match(text, new RegExp(`data-testid="post-${id}"`));
				assert.match(text, new RegExp(`<title>Post ${id}</title>`));
			}
			await page.goto(`${base}/posts/7`);
			await page.getByText("Post id: 7").waitFor();
			const action = await callAction("./app/(tabs)/posts/[id].tsx/default", '[{"id":"2"}]');
			assert.equal(action.status, 200);
			assert.match(action.text, /Rendered by Expo/);
			for (const params of ['[{"id":{"a":1}}]', '[{"id":[1]}]', '["2"]', "[]"]) {
				const { status } = await callAction("./app/(tabs)/posts/[id].tsx/default", params);
				assert.ok(status >= 400, params);
			}
			for (const name of ["generateMetadata", "generateStaticParams"]) {
				const { status } = await callAction(`./app/(tabs)/posts/[id].tsx/${name}`, "[]");
				assert.ok(status >= 400, name);
			}
		});

		it("answers loaders, API routes and middleware", async () => {
			assert.match((await get("/_expo/loaders/posts/index")).text, /"title":"Rendered by Expo"/);
			const api = await get("/api/posts/2");
			assert.equal(JSON.parse(api.text).title, "Rendered by Expo");
			assert.equal(api.headers.get("x-powered-by"), "webpack");
			assert.equal((await get("/api/posts/2", { method: "POST", body: "{}" })).status, 201);
			assert.equal((await get("/api/posts/2", { method: "DELETE" })).status, 405);
			assert.equal((await get("/api/private")).status, 401);
			assert.equal((await get("/api/private", { headers: { authorization: "x" } })).status, 200);
		});

		it("applies redirects, rewrites and the 404 page", async () => {
			const redirect = await get("/old-posts");
			assert.equal(redirect.status, 301);
			assert.match(redirect.headers.get("location"), /posts/);
			assert.equal((await get("/about-me")).status, 200);
			const missing = await get("/nope/x");
			assert.equal(missing.status, 404);
			assert.match(missing.text, /Page not found/);
		});

		it("only runs exported server functions, for its own pages", async () => {
			const likes = "./actions/likes.ts";
			assert.equal((await callAction(`${likes}/likePost`, '["9"]')).status, 200);
			for (const name of ["missing", "__proto__"]) {
				assert.ok((await callAction(`${likes}/${name}`, "[]")).status >= 400, name);
			}
			const crossSite = { "sec-fetch-site": "cross-site" };
			assert.equal((await callAction(`${likes}/likePost`, '["9"]', crossSite)).status, 403);
		});

		it("keeps server code out of the browser files", () => {
			const directory = path.join(root, "dist/client");
			const files = fs.readdirSync(directory, { recursive: true, withFileTypes: true });
			for (const file of files.filter((entry) => entry.isFile())) {
				const content = fs.readFileSync(path.join(file.parentPath || file.path, file.name), "utf8");
				assert.doesNotMatch(content, /Rendered on Node\.js|database of Node\.js|SECRET_ROW/, file.name);
			}
		});

		it("hydrates and navigates without loading a document", async () => {
			await page.goto(`${base}/`);
			await click(page, "counter");
			await page.getByText("Count: 1").waitFor();
			requests.length = 0;
			await click(page, "post-link");
			await page.getByText("Post id: 2").waitFor();
			await page.getByRole("heading", { name: "Rendered by Expo" }).first().waitFor();
			assert.ok(!requests.includes("GET /posts/2"), requests.join("\n"));
			await page.goto(`${base}/settings/account`);
			await page.reload();
			await page.getByTestId("account").waitFor();
		});

		it("has server components in the HTML and hydrates them without a request", async () => {
			const { text } = await get("/feed");
			assert.match(text, /Rendered on Node\.js/);
			assert.match(text, /data-testid="feed-1"/);
			requests.length = 0;
			await page.goto(`${base}/feed`);
			await click(page, "like-1");
			await page.getByText("Likes: 1").waitFor();
			const flights = requests.filter((request) => request.includes("/_flight/"));
			assert.deepEqual(flights, ["POST /_flight/web/ACTION_./actions/likes.ts/likePost.txt"]);
		});

		it("keeps the HTML of the server when it hydrates", async () => {
			for (const url of ["/", "/feed", "/posts/1", "/posts/2", "/settings/account"]) {
				// holds the scripts back until the elements are marked
				let release;
				const marked = new Promise((resolve) => {
					release = resolve;
				});
				await page.route("**/*.js", (route) => marked.then(() => route.continue()));
				await page.goto(base + url, { waitUntil: "commit" });
				// the HTML is complete, and the deferred scripts are still to come
				await page.waitForFunction(() => document.readyState === "interactive");
				await page.evaluate(() => {
					for (const element of document.querySelectorAll("*")) element.fromServer = true;
				});
				release();
				await page.waitForLoadState("networkidle");
				await page.unroute("**/*.js");
				const created = await page.evaluate(() =>
					[...document.querySelectorAll("#root *")]
						.filter((element) => !element.fromServer)
						.map((element) => element.outerHTML)
				);
				assert.deepEqual(created, [], url);
			}
		});

		it("asks for a server component page again when its parameters change", async () => {
			await page.goto(`${base}/posts/1`);
			await page.getByTestId("post-1").waitFor();
			requests.length = 0;
			await click(page, "next-post");
			await page.getByTestId("post-2").getByRole("heading", { name: "Rendered by Expo" }).waitFor();
			assert.ok(requests.some((request) => request.includes("/_flight/")), requests.join("\n"));
			assert.ok(!requests.includes("GET /posts/2"));
			await page.goto(`${base}/posts/1?from=mail`);
			await click(page, "next-post");
			await page.getByText("Post id: 2").waitFor();
		});

		it("keeps a server component layout while its pages change", async () => {
			assert.match((await get("/settings/account")).text, /posts in the database/);
			await page.goto(`${base}/settings/account`);
			await page.getByTestId("settings").evaluate((element) => {
				element.isSame = true;
			});
			requests.length = 0;
			await click(page, "privacy-link");
			await page.getByTestId("privacy").waitFor();
			assert.ok(await page.getByTestId("settings").evaluate((element) => element.isSame));
			assert.ok(!requests.some((request) => request.includes("/_flight/")), requests.join("\n"));
		});

		it("requests server components on client navigation", async () => {
			await page.goto(`${base}/`);
			requests.length = 0;
			await page.locator('a[href="/feed"]').first().click();
			await page.getByTestId("feed-1").waitFor();
			assert.ok(requests.some((request) => request.includes("feed.tsx/default")), requests.join("\n"));
			assert.ok(!requests.includes("GET /feed"));
		});

		if (mode === "development") {
			it("keeps the state when a component changes", async () => {
				await page.goto(`${base}/`);
				await click(page, "counter");
				await page.getByText("Count: 1").waitFor();
				edit("app/(tabs)/index.tsx", "Count: ", "Clicks: ");
				await page.getByText("Clicks: 1").waitFor();
			});

			it("keeps the client state when a server component changes", async () => {
				await page.goto(`${base}/feed`);
				await click(page, "like-2");
				const liked = page.getByTestId("like-2").getByText(/Likes: [1-9]/);
				await liked.waitFor();
				edit("app/(tabs)/feed.tsx", "Rendered on", "Updated on");
				await page.getByText("Updated on Node.js").waitFor();
				await liked.waitFor();
			});
		}

		it("logs no errors in the browser", () => assert.deepEqual(errors, []));
	});
}
