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

// A tap that names no options has `never` for them: it names its loader
// options to read them.
export const unnamed = (compiler: Compiler) => {
	compiler.hooks.compilation.tap("MyPlugin", (compilation) => {
		webpack.NormalModule.getCompilationHooks(compilation).loader.tap(
			"MyPlugin",
			(context) => {
				// @ts-expect-error unnamed loader options cannot be read
				const strict: boolean = context.getOptions().strict;
				return strict;
			}
		);
	});
};
