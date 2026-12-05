// A loader names the exports of a module it imports.
import type { LoaderContext } from "webpack";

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
