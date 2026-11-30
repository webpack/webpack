import fs from "fs";
import path from "path";
import vm from "vm";

it("should start a universal bundle when a cross-origin frame is named process", () => {
	const source = fs
		.readFileSync(path.join(__STATS__.outputPath, "app.mjs"), "utf-8")
		.replace(/^(?:import|export) .*$/gm, "");
	// a cross-origin frame allows reading `window`, while other reads throw
	const frame = new Proxy(
		{},
		{
			get(target, key) {
				if (key === "window") return frame;
				throw new Error(`SecurityError: blocked reading ${String(key)}`);
			}
		}
	);
	const context = vm.createContext({ process: frame });
	vm.runInContext(source, context);
	expect(context.started).toBe("boolean");
});
