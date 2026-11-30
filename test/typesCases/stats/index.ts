// A plugin types the stats keys it adds by declaration merging; a key no
// registry names gives its hooks unknown values, to be narrowed before use.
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
				.for("unregistered")
				.tap("MyPlugin", (object, data) => {
					// @ts-expect-error a key no registry names has unknown values
					object.count = data;
				});
		});
	});
};
