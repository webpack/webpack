// A plugin types the stats keys it adds: by declaration merging into a
// registry, or by naming the values at the hook. A key typed neither way has
// hooks over `never`, so its values cannot be used unnamed.
import type { Compiler } from "webpack";

declare module "webpack" {
	interface StatsFactoryExtractKeys {
		myStats: [{ count?: number }, { count: number }];
	}
}

export const apply = (compiler: Compiler) => {
	compiler.hooks.compilation.tap("MyPlugin", (compilation) => {
		compilation.hooks.statsFactory.tap("MyPlugin", (factory) => {
			factory.hooks.extract.for("myStats").tap("MyPlugin", (object, data) => {
				object.count = data.count;
			});
			factory.hooks.extract
				.for<{ size?: number }, { size: number }>("myOtherStats")
				.tap("MyPlugin", (object, data) => {
					object.size = data.size;
				});
			factory.hooks.extract
				.for("unnamedStats")
				.tap("MyPlugin", (object, data) => {
					// @ts-expect-error a key typed neither way has no usable values
					object.size = data.size;
				});
			factory.hooks.groupResults
				.for("compilation.chunks")
				.tap("MyPlugin", (groupConfigs) => {
					groupConfigs.push({
						getKeys: () => ["all"],
						createGroup: (key, children) => ({
							type: "chunks",
							children,
							// @ts-expect-error a function is not a stats JSON value
							format: () => key
						})
					});
					groupConfigs.push({
						getKeys: () => ["all"],
						// @ts-expect-error a group of chunks lists chunks
						createGroup: () => ({ type: "chunks", children: [1, 2] })
					});
				});
		});
		compilation.hooks.statsPrinter.tap("MyPlugin", (printer) => {
			printer.hooks.print
				.for<{ size: number }>("myOtherStats")
				.tap("MyPlugin", (object) => `${object.size} bytes`);
		});
	});
};
