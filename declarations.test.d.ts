declare module "*.json";

// hash-wasm's single-algorithm bundle, typed like the same export of its entry
declare module "hash-wasm/dist/xxhash64.umd.min" {
	export { createXXHash64 } from "hash-wasm";
}

// only required by a few CSS test cases; ships no types
declare module "less";
declare module "less-loader";

declare module "wast-loader" {
	const loader: (source: string) => void;
	export = loader;
}

// What a module evaluated at runtime exports, whatever its author wrote.
type RuntimeValue =
	| string
	| number
	| boolean
	| bigint
	| symbol
	| null
	| undefined
	| ((...args: RuntimeValue[]) => RuntimeValue)
	| { [name: string]: RuntimeValue };

type Env = Record<string, any>;
type TestOptions = { testPath: string; srcPath: string };

// jest-circus internal state, exposed on `global` by test/harness/patch-node-env.js
// eslint-disable-next-line no-var
declare var JEST_STATE_SYMBOL: import("@jest/types").Circus.State;

// the environment's `require`, set by test/harness/patch-node-env.js
// eslint-disable-next-line no-var
declare var __REQUIRE_TYPESCRIPT__: (request: string) => RuntimeValue;

declare namespace jest {
	interface Matchers<R> {
		toBeTypeOf: (
			expected:
				| "string"
				| "number"
				| "bigint"
				| "boolean"
				| "symbol"
				| "undefined"
				| "object"
				| "function"
		) => void;
		toEndWith: (expected: string) => void;
	}
}

// Check source classes too: the public declarations do not expose every subclass.
type AssertModuleState<T extends true> = T;
type SameModuleState<Left, Right> =
	(<T>() => T extends Left ? 1 : 2) extends <T>() => T extends Right ? 1 : 2
		? true
		: false;

type NormalModuleBuildInfoMatches = AssertModuleState<
	SameModuleState<
		InstanceType<typeof import("./lib/module/NormalModule")>["buildInfo"],
		import("./lib/module/NormalModule").NormalModuleBuildInfo | undefined
	>
>;

type HtmlModuleBuildInfoMatches = AssertModuleState<
	SameModuleState<
		import("./lib/html/HtmlModule")["buildInfo"],
		import("./lib/html/HtmlModule").HtmlModuleBuildInfo | undefined
	>
>;

type AssetModuleBuildInfoMatches = AssertModuleState<
	SameModuleState<
		import("./lib/asset/AssetModule")["buildInfo"],
		import("./lib/asset/AssetModule").AssetModuleBuildInfo | undefined
	>
>;

type JsonModuleBuildInfoMatches = AssertModuleState<
	SameModuleState<
		import("./lib/json/JsonModule")["buildInfo"],
		import("./lib/json/JsonModule").JsonModuleBuildInfo | undefined
	>
>;

type JavascriptModuleBuildInfoMatches = AssertModuleState<
	SameModuleState<
		import("./lib/javascript/JavascriptModule")["buildInfo"],
		| import("./lib/javascript/JavascriptModule").JavascriptModuleBuildInfo
		| undefined
	>
>;

type JavascriptModuleBuildMetaMatches = AssertModuleState<
	SameModuleState<
		import("./lib/javascript/JavascriptModule")["buildMeta"],
		| import("./lib/javascript/JavascriptModule").JavascriptModuleBuildMeta
		| undefined
	>
>;

type CssModuleBuildInfoMatches = AssertModuleState<
	SameModuleState<
		import("./lib/css/CssModule")["buildInfo"],
		import("./lib/css/CssModule").CssModuleBuildInfo | undefined
	>
>;

type CssModuleBuildMetaMatches = AssertModuleState<
	SameModuleState<
		import("./lib/css/CssModule")["buildMeta"],
		import("./lib/css/CssModule").CssModuleBuildMeta | undefined
	>
>;

type SyncWasmModuleBuildMetaMatches = AssertModuleState<
	SameModuleState<
		import("./lib/wasm-sync/SyncWasmModule")["buildMeta"],
		import("./lib/wasm-sync/SyncWasmModule").SyncWasmModuleBuildMeta | undefined
	>
>;

type ContextModuleBuildInfoMatches = AssertModuleState<
	SameModuleState<
		import("./lib/context/ContextModule")["buildInfo"],
		import("./lib/context/ContextModule").ContextModuleBuildInfo | undefined
	>
>;

type ExternalModuleBuildInfoMatches = AssertModuleState<
	SameModuleState<
		import("./lib/externals/ExternalModule")["buildInfo"],
		import("./lib/externals/ExternalModule").ExternalModuleBuildInfo | undefined
	>
>;

// TypeScript 7 takes the constructor's `this.buildInfo = {...}` as the declaration, without `undefined`.
type ConcatenatedModuleBuildInfoMatches = AssertModuleState<
	SameModuleState<
		NonNullable<import("./lib/optimize/ConcatenatedModule")["buildInfo"]>,
		import("./lib/optimize/ConcatenatedModule").ConcatenatedModuleBuildInfo
	>
>;

type ConcatenatedModuleBuildMetaMatches = AssertModuleState<
	SameModuleState<
		import("./lib/optimize/ConcatenatedModule")["buildMeta"],
		| import("./lib/javascript/JavascriptModule").JavascriptModuleBuildMeta
		| undefined
	>
>;
