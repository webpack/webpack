// A loader names the exports of a module it imports.
import type {
	Compilation,
	ExecuteModuleResult,
	LoaderContext,
	Module
} from "webpack";

interface MyExports {
	value: number;
}

export const viaLoader = async (context: LoaderContext<{}>) => {
	const exports = await context.importModule<MyExports>("./my-module");
	const value: number = exports.value;
	// @ts-expect-error the exports are `MyExports`
	const wrong: string = exports.value;
	context.importModule<MyExports>("./my-module", {}, (err, result) => {
		const fromCallback: number | undefined = result?.value;
		return fromCallback;
	});
	return [value, wrong];
};

// Naming nothing keeps the exports open, as before.
export const unnamed = async (context: LoaderContext<{}>) => {
	const exports = await context.importModule("./my-module");
	const anything: string = exports.whatever;
	return anything;
};

// A wrapper calling the method it replaces still type-checks.
export const wrapped = (context: LoaderContext<{}>) => {
	const original = context.importModule;
	const result: Promise<MyExports> = original.call(context, "./my-module");
	return result;
};

// A plugin names the exports of a module it executes at build time.
export const viaCompilation = (compilation: Compilation, module: Module) => {
	compilation.executeModule(
		module,
		{},
		(err, result?: ExecuteModuleResult<MyExports> | null) => {
			if (!result) return;
			const value: number = result.exports.value;
			// @ts-expect-error the exports are `MyExports`
			const wrong: string = result.exports.value;
			return [value, wrong];
		}
	);
	// Naming nothing keeps the exports open, as before.
	compilation.executeModule(module, {}, (err, result) => {
		const anything: string = result?.exports.whatever;
		return anything;
	});
};

// A wrapper replacing the method still type-checks.
export const wrappedExecute = (compilation: Compilation) => {
	const original = compilation.executeModule;
	compilation.executeModule = (module, options, callback) => {
		original.call(compilation, module, options, callback);
	};
};
