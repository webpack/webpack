"use strict";

const cached = Buffer.allocUnsafeSlow(4);
cached.fill(65);

/** @type {import("webpack").LoaderDefinition} */
module.exports = function loader() {
	const kind = this.resourceQuery.slice(1);
	let source;
	switch (kind) {
		case "slice": source = Buffer.alloc(1024 * 1024, 65).subarray(13, 17); break;
		case "pooled": source = Buffer.from("AAAA"); break;
		case "empty": source = Buffer.alloc(0); break;
		case "string": return "AAAA";
		case "cached":
			if (cached.byteLength !== 4) throw new Error("cached source detached");
			source = cached; break;
		case "shared": source = Buffer.from(new SharedArrayBuffer(4)); source.fill(65); break;
		case "shadowed":
		case "shadowed-short":
			source = Buffer.alloc(4, 65);
			Object.defineProperty(source, "length", { value: kind === "shadowed" ? 8 : 2 });
			Object.defineProperty(source, "buffer", { get() { throw new Error("custom buffer getter called"); } });
			Object.defineProperty(source, "copy", { value() { throw new Error("custom copy called"); } });
			Object.defineProperty(source, Symbol.iterator, { value() { throw new Error("custom iterator called"); } });
			break;
		default: source = Buffer.allocUnsafeSlow(4); source.fill(65);
	}
	if (kind === "nullish") {
		this.callback(null, source, null, undefined);
		return;
	}
	const map = { version: 3, file: "output.bin", sources: ["input.bin"], names: [], mappings: "", sourcesContent: ["AAAA"] };
	if (kind === "metadata") {
		this.callback(null, source, map, { alias: source });
		return;
	}
	if (kind === "map") {
		this.callback(null, source, map);
		return;
	}
	if (kind === "getter-mutation" || kind === "getter-detach") {
		this.callback(null, source, null, {
			nested: {
				get alias() {
					if (kind === "getter-detach") {
						const { port1, port2 } = new (require("worker_threads").MessageChannel)();
						port1.postMessage(source.buffer, [/** @type {ArrayBuffer} */ (source.buffer)]);
						port1.close();
						port2.close();
					} else source.fill(66);
					return source;
				}
			}
		});
		return;
	}
	this.callback(null, source);
	if (kind === "mutate") source.fill(66);
};
