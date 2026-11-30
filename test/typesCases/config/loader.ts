// A plugin's loader hook callback names the options its loaders take.
import type { Compiler, LoaderContext } from "webpack";
import webpack from "webpack";

interface MyLoaderOptions {
	strict: boolean;
}

export const apply = (compiler: Compiler) => {
	compiler.hooks.compilation.tap("MyPlugin", (compilation) => {
		webpack.NormalModule.getCompilationHooks(compilation).loader.tap(
			"MyPlugin",
			(context: LoaderContext<MyLoaderOptions>) => {
				const strict: boolean = context.getOptions().strict;
				return strict;
			}
		);
	});
};
