"use strict";

const assert = require("assert");

/** @type {import("webpack").Configuration} */
module.exports = {
	mode: "development",
	experiments: { threads: { max: 1 } },
	module: {
		rules: [
			{
				test: /\.bin$/,
				type: "asset/resource",
				threads: true,
				use: ["./loader"]
			}
		]
	},
	plugins: [
		{
			apply(compiler) {
				const { NormalModule } = compiler.webpack;
				const worker = compiler.worker(
					require.resolve("../../../fixtures/worker-pool/transfer")
				);
				compiler.hooks.beforeCompile.tapPromise(
					"CheckTransferredInput",
					async () => {
						const input = new Uint8Array([7, 8]);
						const result = await worker.run(
							{ method: "roundTrip", args: [input] },
							{ transferList: [input.buffer] }
						);
						assert.deepStrictEqual(result, new Uint8Array([8, 8]));
						assert.strictEqual(input.byteLength, 0);
						assert.strictEqual(await worker.run("lastLength"), 0);
					}
				);
				compiler.hooks.compilation.tap(
					"CheckTransferredSource",
					(compilation) => {
						NormalModule.getCompilationHooks(compilation).processResult.tap(
							"CheckTransferredSource",
							(result, module) => {
								if (!module.resource.includes("input.bin")) return result;
								const source = result[0];
								const kind = module.resource.slice(
									module.resource.indexOf("?") + 1
								);
								if (kind === "string") {
									assert.strictEqual(source, "AAAA");
									return result;
								}
								assert(Buffer.isBuffer(source));
								assert.strictEqual(
									source.toString(),
									kind === "empty" ? "" : kind === "mutate" ? "BBBB" : "AAAA"
								);
								if (kind === "metadata" || kind === "map") {
									const map = result[1];
									assert(map && typeof map === "object" && map.sourcesContent);
									assert.strictEqual(map.sourcesContent[0], "AAAA");
								}
								if (kind === "metadata" || kind.startsWith("getter-")) {
									const metadata =
										/** @type {{ alias: Uint8Array, nested: { alias: Uint8Array } }} */ (
											result[2]
										);
									const alias =
										kind === "metadata"
											? metadata.alias
											: metadata.nested.alias;
									assert.strictEqual(Buffer.from(alias).toString(), "AAAA");
									assert.notStrictEqual(source.buffer, alias.buffer);
								} else if (kind !== "shared" && kind !== "map") {
									assert.strictEqual(source.buffer.byteLength, source.length);
								}
								return result;
							}
						);
					}
				);
			}
		}
	]
};
