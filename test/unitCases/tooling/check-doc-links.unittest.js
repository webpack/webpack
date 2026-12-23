"use strict";

const fs = require("fs");
const http = require("http");
const https = require("https");
const os = require("os");
const path = require("path");
const rimraf = require("rimraf");
const { execFileSync, spawnSync } = require("child_process");
const { fixture } = require("../../helpers/fixture");
const {
	collectLinks,
	checkRemote,
	checkLinks,
	docFiles,
	formatFinding,
	main
} = require("../../../tooling/check-doc-links");

/** @typedef {import("../../../tooling/check-doc-links").DocLink} DocLink */

const source = fixture("markdown", "docs-link-checker");

describe("documentation links", () => {
	it("uses Markdown nodes, reference definitions, GFM tables and HTML attributes", () => {
		const links = collectLinks(source, "README.md");
		expect(links.map(({ url }) => url)).toEqual([
			"https://example.test/ok",
			"./image.svg",
			"https://example.test/missing",
			"https://example.test/redirect",
			"mailto:user@example.test",
			"http://www.example.test/literal",
			"./guide.md",
			"https://example.test/image?a=1&b=2",
			"https://example.test/table",
			"./image.svg",
			"./image.svg"
		]);
		expect(links[0]).toMatchObject({ file: "README.md", line: 3, column: 1 });
		expect(links[6]).toMatchObject({ line: 13 });
	});

	it("prints the failed link as Markdown in diagnostics", () => {
		const link = collectLinks(source, "README.md")[0];
		expect(
			formatFinding({ link, result: { status: "broken", reason: "HTTP 404" } })
		).toBe(
			"README.md:3:1: ERROR HTTP 404: https://example.test/ok\n  [inline](https://example.test/ok)"
		);
		expect(
			formatFinding({
				link,
				result: { status: "unverified", reason: "HTTP 429" }
			})
		).toContain("WARN HTTP 429");
	});

	it("checks decoded local paths, skipping fragments and non-HTTP schemes", async () => {
		const root = fs.mkdtempSync(path.join(os.tmpdir(), "webpack-doc-links-"));
		try {
			fs.mkdirSync(path.join(root, "docs"));
			fs.writeFileSync(path.join(root, "a file.md"), "");
			/** @type {DocLink[]} */
			const links = [
				"../a%20file.md#heading",
				"/a%20file.md?raw=1",
				"#heading",
				"mailto:test@example.test",
				"data:image/png;base64,eA==",
				"./missing.md",
				"./invalid%zz.md",
				"https://[invalid"
			].map((url) => ({
				url,
				file: "docs/guide.md",
				line: 1,
				column: 1,
				source: ""
			}));
			const { findings, checked } = await checkLinks(links, { root });
			expect(checked).toBe(0);
			expect(findings.map(({ link }) => link.url)).toEqual([
				"./missing.md",
				"./invalid%zz.md",
				"https://[invalid"
			]);
			expect(findings.every(({ result }) => result.status === "broken")).toBe(
				true
			);
		} finally {
			rimraf.sync(root);
		}
	});

	it("selects maintained tracked docs and ignores fixture snapshots and generated files", () => {
		const root = fs.mkdtempSync(path.join(os.tmpdir(), "webpack-doc-files-"));
		try {
			for (const file of [
				"README.md",
				"CHANGELOG.md",
				"docs/guide.md",
				"docs/guide.markdown",
				"tooling/TOOLS.md",
				"examples/one/README.md",
				"examples/one/template.md",
				"test/fixtures/markdown/one/snapshot.md",
				".changeset/change.md"
			]) {
				fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
				fs.writeFileSync(path.join(root, file), "");
			}
			execFileSync("git", ["init", "--quiet"], { cwd: root });
			execFileSync("git", ["add", "."], { cwd: root });
			expect(docFiles(root)).toEqual([
				"README.md",
				"docs/guide.markdown",
				"docs/guide.md",
				"examples/one/README.md",
				"tooling/TOOLS.md"
			]);
		} finally {
			rimraf.sync(root);
		}
	});

	it("reports totals and an exit code for missing and existing local destinations", async () => {
		const root = fs.mkdtempSync(path.join(os.tmpdir(), "webpack-doc-report-"));
		const output = jest.spyOn(console, "log").mockImplementation(() => {});
		try {
			const file = path.join(root, "README.md");
			fs.writeFileSync(file, fixture("markdown", "docs-link-local-missing"));
			expect(await main([file])).toBe(1);
			expect(output).toHaveBeenLastCalledWith(
				"Checked 1 documents, 1 links, 0 unique HTTP URLs: 1 broken, 0 unverified."
			);
			fs.writeFileSync(path.join(root, "missing.md"), "");
			expect(await main([file])).toBe(0);
			expect(output).toHaveBeenLastCalledWith(
				"Checked 1 documents, 1 links, 0 unique HTTP URLs: 0 broken, 0 unverified."
			);
		} finally {
			output.mockRestore();
			rimraf.sync(root);
		}
	});

	it("exits unsuccessfully and prints a missing local link", () => {
		const root = fs.mkdtempSync(path.join(os.tmpdir(), "webpack-doc-cli-"));
		try {
			const file = path.join(root, "README.md");
			fs.writeFileSync(file, fixture("markdown", "docs-link-local-missing"));
			const result = spawnSync(
				"node",
				[path.resolve(__dirname, "../../../tooling/check-doc-links.js"), file],
				{ encoding: "utf8" }
			);
			expect(result.status).toBe(1);
			expect(result.stdout).toContain("ERROR local file does not exist");
			expect(result.stdout).toContain("[guide](./missing.md)");
		} finally {
			rimraf.sync(root);
		}
	});

	it("exits unsuccessfully for missing local documents", () => {
		const result = spawnSync(
			"node",
			[
				path.resolve(__dirname, "../../../tooling/check-doc-links.js"),
				path.resolve(__dirname, "does-not-exist.md")
			],
			{ encoding: "utf8" }
		);
		expect(result.status).toBe(1);
		expect(result.stderr).toContain("ENOENT");
	});
});

describe("HTTP documentation links", () => {
	/** @type {http.Server} */
	let server;
	let origin = "";
	/** @type {Map<string, number>} */
	const requests = new Map();
	beforeAll(async () => {
		server = http.createServer((request, response) => {
			const target = request.url || "/";
			const key = `${request.method} ${target}`;
			requests.set(key, (requests.get(key) || 0) + 1);
			if (target === "/hang") return;
			if (target === "/head-redirect" && request.method === "HEAD") {
				response.writeHead(302, { location: "/missing" });
				response.end();
				return;
			}
			if (
				target === "/redirect" ||
				target === "/loop" ||
				target === "/ftp" ||
				target.startsWith("/chain/")
			) {
				response.writeHead(302, {
					location:
						target === "/redirect"
							? "/ok"
							: target === "/ftp"
								? "ftp://example.test/"
								: target === "/loop"
									? "/loop"
									: `/chain/${Number(target.slice(7)) + 1}`
				});
			} else {
				const status =
					target === "/missing" || target.startsWith("/webpack/")
						? 404
						: target === "/gone"
							? 410
							: target === "/denied"
								? 403
								: target === "/limited"
									? 429
									: target === "/error"
										? 503
										: target === "/get-only" && request.method === "HEAD"
											? 405
											: target === "/head-missing" && request.method === "HEAD"
												? 404
												: 200;
				response.writeHead(status);
			}
			response.end();
		});
		/** @type {Promise<void>} */
		const listening = new Promise((resolve) =>
			server.listen(0, "127.0.0.1", () => resolve())
		);
		await listening;
		origin = `http://127.0.0.1:${/** @type {import("net").AddressInfo} */ (server.address()).port}`;
	});
	afterAll(async () => {
		/** @type {Promise<void>} */
		const closed = new Promise((resolve) => server.close(() => resolve()));
		await closed;
	});
	beforeEach(() => requests.clear());

	it.each([
		["/ok", "ok"],
		["/redirect", "ok"],
		["/get-only", "ok"],
		["/head-missing", "ok"],
		["/head-redirect", "ok"],
		["/missing", "broken"],
		["/gone", "broken"],
		["/denied", "unverified"],
		["/limited", "unverified"],
		["/error", "unverified"],
		["/loop", "unverified"],
		["/chain/0", "unverified"],
		["/ftp", "unverified"]
	])("checks %s", async (target, status) => {
		expect((await checkRemote(origin + target)).status).toBe(status);
	});

	it("only warns of a missing Open Collective place", async () => {
		const send = jest
			.spyOn(https, "request")
			.mockImplementation((url, options, callback) =>
				http.request(
					new URL(/** @type {URL} */ (url).pathname, origin),
					{ method: options.method },
					callback
				)
			);
		try {
			for (const [url, status] of [
				[
					"https://opencollective.com/webpack/backer/51/avatar.svg?a=b",
					"unverified"
				],
				["https://opencollective.com/webpack/sponsor/7/website", "unverified"],
				["https://opencollective.com/webpack/backers", "broken"],
				["https://opencollective.com/webpack/x?a=/backer/51/website", "broken"],
				["https://example.test/webpack/backer/51/avatar.svg", "broken"]
			]) {
				await expect(checkRemote(url)).resolves.toEqual({
					status,
					reason: "HTTP 404"
				});
			}
		} finally {
			send.mockRestore();
		}
	});

	it("bounds a server that never responds", async () => {
		expect(await checkRemote(`${origin}/hang`, 30)).toEqual({
			status: "unverified",
			reason: "request timed out"
		});
	});

	it("deduplicates destinations across documents and URL fragments", async () => {
		/** @type {DocLink[]} */
		const links = ["one", "two"].map((name) => ({
			url: `${origin}/missing#${name}`,
			file: `${name}.md`,
			line: 1,
			column: 1,
			source: ""
		}));
		const { checked, findings } = await checkLinks(links, { concurrency: 2 });
		expect(checked).toBe(1);
		expect(findings).toHaveLength(2);
		expect(requests.get("HEAD /missing")).toBe(1);
		expect(requests.get("GET /missing")).toBe(1);
	});

	it("rejects invalid execution limits", async () => {
		await expect(checkLinks([], { concurrency: 0 })).rejects.toThrow(
			/positive integer/
		);
		await expect(checkLinks([], { timeout: 0 })).rejects.toThrow(/positive/);
	});
});
