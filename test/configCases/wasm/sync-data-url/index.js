import fs from "fs";
import path from "path";
import webpackPackage from "../../../../package.json";

it("should emit only the bytes of a wasm module from a data: URL", async () => {
	const wasm = await import(
		"data:application/wasm;base64,AGFzbQEAAAABBQFgAAF/AwIBAAcHAQNhbnMAAAoGAQQAQSoL"
	);
	expect(wasm.ans()).toBe(42);
	const files = fs
		.readdirSync(__STATS__.outputPath)
		.filter((file) => file.endsWith(".wasm"));
	expect(files).toHaveLength(1);
	const emitted = fs.readFileSync(path.join(__STATS__.outputPath, files[0]));
	const wasmModule = new WebAssembly.Module(emitted);
	const sections = WebAssembly.Module.customSections(wasmModule, "producers");
	const { version } = webpackPackage;
	const producer = Buffer.from(
		`\x01\x03sdk\x01\x07Webpack${String.fromCharCode(version.length)}${version}`
	);
	expect(sections.map((section) => Buffer.from(section))).toEqual([producer]);

	// Keep the size check around the module and init function. The custom
	// section adds a one-byte ID, a one-byte length, its name, and its payload.
	const producersLength =
		2 + Buffer.byteLength("\x09producers") + producer.length;
	expect(emitted.length - producersLength).toBeLessThan(64);
});
