// A function style configuration gets webpack-cli's `env` and `argv` types,
// unless it names its own.
import webpack from "webpack";
import type { ConfigurationArgv, ConfigurationEnv } from "webpack";

export const cli = webpack.defineConfig((env, argv) => {
	const serve: boolean | undefined = env.WEBPACK_SERVE;
	const custom: ConfigurationEnv[string] = env.custom;
	// a CLI argument is narrowed by the flag's type: `--mode` parses to a string
	const mode = argv.mode === "production" ? "production" : "development";
	return { mode: serve ? "development" : mode, name: String(custom) };
});

interface Env {
	production?: boolean;
}

export const named = webpack.defineConfig((env: Env, argv: ConfigurationArgv) => ({
	mode: env.production ? "production" : "development",
	watch: argv.watch === true
}));

export const list = webpack.defineConfig(
	Promise.resolve([(env: Env) => ({ name: String(env.production) }), () => ({})])
);

export const object = webpack.defineConfig({ mode: "production" });

export const unnamed = webpack.defineConfig((env) => {
	// @ts-expect-error an `--env` value is narrowed before use as a boolean
	const production: boolean = env.production;
	return { name: String(production) };
});

// The result keeps its input's shape: a factory stays callable with the
// arguments it declares, a list indexable and a promise awaitable.
export const shapes = async (argv: ConfigurationArgv) => {
	named({ production: true }, argv);
	const listed = webpack.defineConfig([(env: Env) => ({ name: String(env.production) })]);
	listed[0]({ production: false }, argv);
	const promised = await webpack.defineConfig(Promise.resolve((env: Env) => ({ name: String(env.production) })));
	promised({}, argv);
	const all = await list;
	all[0]({}, argv);
};

export const json = webpack.defineConfig((env, argv) => ({
	name: typeof argv.json === "string" ? argv.json : "stdout"
}));
