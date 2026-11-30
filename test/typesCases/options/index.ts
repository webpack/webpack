// Options a configuration passes in must take an object typed by an
// interface. An interface has no index signature, so it fits
// `{ [key: string]: any }` but not `{ [key: string]: unknown }`.
import type { Configuration } from "webpack";
import webpack from "webpack";

interface LoaderOptions {
	transpileOnly: boolean;
}

interface ModuleTypeOptions {
	strict: boolean;
}

interface Env {
	production?: boolean;
}

const loaderOptions: LoaderOptions = { transpileOnly: true };
const moduleTypeOptions: ModuleTypeOptions = { strict: true };

export const config: Configuration = {
	loader: moduleTypeOptions,
	module: {
		parser: { "my-type": moduleTypeOptions },
		generator: { "my-type": moduleTypeOptions },
		rules: [
			{ loader: "my-loader", options: loaderOptions },
			{ loader: "my-loader", options: "transpileOnly" },
			{ use: [{ loader: "my-loader", options: loaderOptions }] },
			{ parser: moduleTypeOptions, generator: moduleTypeOptions }
		]
	},
	plugins: [new webpack.LoaderOptionsPlugin({ options: loaderOptions })]
};

export const factory = webpack.defineConfig((env: Env) => ({
	mode: env.production ? "production" : "development"
}));

// The CLI writes its arguments into a configuration typed as one.
export const problems = webpack.cli.processArguments(
	webpack.cli.getArguments(),
	config,
	{ mode: ["production"] }
);
