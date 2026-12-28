type EXPECTED_ANY = any;
type EXPECTED_FUNCTION = Function;
type EXPECTED_OBJECT = object;
// What a `throw` or a rejected promise hands on: any value can be thrown, so
// `unknown` is its real type and the coverage report leaves it out.
type ThrownValue = unknown;

// Ironclad's number types (tooling/ironclad/SUBSET.md): each is what it holds on
// Node.js to TypeScript, and the width the compiler gives it.
type i8 = number;
type i16 = number;
type i32 = number;
type i64 = bigint;
// An `i32` that is never `0`, Rust's `NonZero`.
type NonZeroI32 = number;
type u8 = number;
type u16 = number;
type u32 = number;
type u64 = bigint;
type isize = number;
type usize = number;
type f32 = number;
type f64 = number;

// Ironclad's ownership, Rust's references and smart pointers, in types: what
// TypeScript checks of each, and what the compiler reads it as.
// Rust's `Cell` and `RefCell`: a field or `static` written through a borrow,
// which `Borrowed<T>` leaves writable. `Cell` holds a value replaced whole, a
// string, number or boolean, as Rust's `Cell::get` needs `Copy`.
declare const interiorMutableBrand: unique symbol;
type Cell<
	T extends string | number | bigint | boolean | symbol | null | undefined,
	_Lifetime extends string = never
> = T & {
	readonly [interiorMutableBrand]?: true;
};
type RefCell<T, _Lifetime extends string = never> = T & {
	readonly [interiorMutableBrand]?: true;
};
type InteriorMutableKeys<T> = {
	[K in keyof T]-?: NonNullable<T[K]> extends {
		readonly [interiorMutableBrand]?: true;
	}
		? K
		: never;
}[keyof T];
// Deep, as Rust's `&` is: nothing reached through a borrow is written but a
// cell. A primitive, branded `number & { … }` too, a function, typed array
// or `RegExp` is kept: none has a read-only form, nor tells what writes.
// `Lifetime` names Rust's `'a`, `Borrowed<T, "a">` as `&'a T`, for ironclad alone.
type Borrowed<T, _Lifetime extends string = never> = T extends
	| string
	| number
	| bigint
	| boolean
	| symbol
	| null
	| undefined
	| ((...args: EXPECTED_ANY[]) => EXPECTED_ANY)
	| ArrayBufferView
	| ArrayBuffer
	| RegExp
	? T
	: T extends Map<infer K, infer V>
		? ReadonlyMap<K, Borrowed<V>>
		: T extends Set<infer E>
			? ReadonlySet<Borrowed<E>>
			: T extends readonly (infer E)[]
				? ReadonlyArray<Borrowed<E>>
				: T extends object
					? [InteriorMutableKeys<T>] extends [never]
						? { readonly [K in keyof T]: Borrowed<T[K]> }
						: {
								readonly [
									K in keyof T as K extends InteriorMutableKeys<T> ? never : K
								]: Borrowed<T[K]>;
							} & Pick<T, InteriorMutableKeys<T>>
					: T;
type MutablyBorrowed<T, _Lifetime extends string = never> = T;
type Mutable<T, _Lifetime extends string = never> = T;
type Owned<T, _Lifetime extends string = never> = T;
type ReferenceCounted<T> = T;
type WeakReference<T> = T;
// Rust's `*mut T`: what another owns, never freed or checked through it.
type RawPointer<T> = T;
// Rust's `FnOnce`: a callback called at most once.
type Once<F> = F;
// Rust's `move ||`: a closure that owns what it captures, written on its cast.
type Move<F> = F;
// Rust's `Rc`: a class every holder shares, `@implements {Shared}`.
interface Shared {}
// What Ironclad compiles a type as, `T` to TypeScript: a tree node is its id,
// `CompiledAs<Node, number>`, and a function's result a constant, `CompiledAs<boolean, false>`.
type CompiledAs<T, _Compiled> = T;

/**
 * What a loader keeps between its pitch and normal phase, by key. webpack keeps
 * none of its own, so it starts empty, which only an interface can be.
 * A loader types its own keys by declaration merging: `declare module "webpack" { interface KnownLoaderData { myKey?: MyType } }`.
 * @augmentable
 */
interface KnownLoaderData {}

type SerializedValue =
	import("./lib/serialization/types").ComplexSerializableType;

/**
 * The objects webpack's own serializers write, one property per kind of object.
 * Their containers are named interfaces: a recursive type can only be deferred through one.
 * A plugin types the classes it registers by declaration merging: `declare module "webpack" { interface KnownSerializedObjectTypes { myClass: MyClass } }`.
 * @augmentable
 */
interface KnownSerializedObjectTypes {
	/** a plain object, with or without a prototype */
	object: SerializedRecord;
	/** an array */
	array: SerializedArray;
	/** a map */
	map: SerializedMap;
	/** a set */
	set: SerializedSet;
	/** a date */
	date: Date;
	/** a regular expression */
	regExp: RegExp;
	/** an error, of any built-in error class */
	error: Error;
	/** a source of `webpack-sources` */
	source: import("webpack-sources").Source;
	/** a position of the JavaScript parser */
	parserPosition: import("./lib/javascript/syntax-parser").ParserPosition;
	/** an instance of a class passed to `makeSerializable` */
	serializable: import("./lib/util/makeSerializable").SerializingInstance;
}

/** A plain object the serializer writes, by key. */
interface SerializedRecord {
	[key: string]: SerializedValue;
}

/** An array the serializer writes, by index: a type extending `Array` would print invalid in `types.d.ts`. */
interface SerializedArray {
	readonly length: number;
	[index: number]: SerializedValue;
}

/** A map the serializer writes. */
interface SerializedMap extends Map<SerializedValue, SerializedValue> {}

/** A set the serializer writes. */
interface SerializedSet extends Set<SerializedValue> {}

// Set only when webpack itself runs bundled by webpack.
declare const __webpack_require__:
	undefined | ((moduleId: string | number) => unknown);

declare module "*.json";
declare module "rimraf";

// The yamljs 0.3 calls the examples make; the package ships no types
declare module "yamljs" {
	export function parse(yaml: string): unknown;
	export function stringify(
		value: unknown,
		inline?: number,
		spaces?: number
	): string;
}

declare module "color-name" {
	const colors: { [name: string]: [number, number, number] };
	export = colors;
}

// The config half of browserslist, which the default target reads without the
// caniuse data a query needs
declare module "browserslist/node" {
	export function loadConfig(opts: {
		path?: string;
		config?: string;
		env?: string;
	}): string | string[] | undefined;
}

// Deprecated NodeJS API usages in webpack
declare namespace NodeJS {
	interface Process {
		binding(internalModule: string): any;
	}
	interface ProcessVersions {
		pnp: "1" | "3";
	}
}

declare module "typescript-iterable" {
	// New iterator interfaces from `lib.es2015.iterable.d.ts` for compatibility with old typescript versions and `dispose`
	interface Disposable {
		[Symbol.dispose](): void;
	}

	export interface IteratorObject<T, TReturn = unknown, TNext = unknown>
		extends Iterator<T, TReturn, TNext>, Disposable {
		[Symbol.iterator](): IteratorObject<T, TReturn, TNext>;
	}

	export interface SetIterator<T> extends IteratorObject<
		T,
		BuiltinIteratorReturn,
		unknown
	> {
		[Symbol.iterator](): SetIterator<T>;
	}
}

// There are no typings for @webassemblyjs/ast
declare module "@webassemblyjs/ast" {
	export class AST extends Node {
		type: "Program";
		body: [Module];
	}
	export interface Visitor {
		ModuleImport?: (p: NodePath<ModuleImport>) => void;
		ModuleExport?: (p: NodePath<ModuleExport>) => void;
		Start?: (p: NodePath<Start>) => void;
		Global?: (p: NodePath<Global>) => void;
	}
	export function traverse(node: Node, visitor: Visitor): void;
	export class NodePath<T> {
		node: T;
		remove(): void;
	}
	export class Node {
		type: string;
	}
	export class Identifier extends Node {
		value: string;
	}
	export class Start extends Node {
		index: Identifier;
	}
	export class Module extends Node {
		id: string;
		fields: Node[];
		metadata?: Record<string, EXPECTED_ANY>;
	}
	export class ModuleImportDescription {
		type: string;
		valtype?: string;
		id?: Identifier;
		signature?: Signature;
		mutability: string;
	}
	export class ModuleImport extends Node {
		module: string;
		descr: ModuleImportDescription;
		name: string;
	}
	export class ModuleExport extends Node {
		name: string;
		descr: ModuleExportDescr;
	}
	type Index = NumberLiteral;
	export class ModuleExportDescr extends Node {
		type: string;
		exportType: string;
		id: Index;
	}
	export class NumberLiteral extends Node {
		value: number;
		raw: string;
	}
	export class FloatLiteral extends Node {}
	export class GlobalType extends Node {
		valtype: string;
		mutability: string;
	}
	export class Global extends Node {
		init: Instruction[];
		globalType: GlobalType;
	}
	export class FuncParam extends Node {
		valtype: string;
	}
	export class Instruction extends Node {
		id: string;
		args: NumberLiteral[];
	}
	export class CallInstruction extends Instruction {}
	export class ObjectInstruction extends Instruction {}
	export class Func extends Node {
		signature: Signature;
	}
	export class Signature {
		type: "Signature";
		params: FuncParam[];
		results: string[];
	}
	export class TypeInstruction extends Node {}
	export class IndexInFuncSection extends Node {}
	export function indexLiteral(index: number): Index;
	export function numberLiteralFromRaw(num: number): NumberLiteral;
	export function floatLiteral(
		value: number,
		nan?: boolean,
		inf?: boolean,
		raw?: string
	): FloatLiteral;
	export function global(globalType: GlobalType, nodes: Node[]): Global;
	export function identifier(identifier: string): Identifier;
	export function funcParam(valType: string, id: Identifier): FuncParam;
	export function instruction(inst: string, args?: Node[]): Instruction;
	export function callInstruction(funcIndex: Index): CallInstruction;
	export function objectInstruction(
		kind: string,
		type: string,
		init: Node[]
	): ObjectInstruction;
	export function signature(params: FuncParam[], results: string[]): Signature;
	export function func(
		initFuncId: Identifier,
		signature: Signature,
		funcBody: Instruction[]
	): Func;
	export function typeInstruction(
		id: Identifier | undefined,
		functype: Signature
	): TypeInstruction;
	export function indexInFuncSection(index: Index): IndexInFuncSection;
	export function moduleExport(
		identifier: string,
		descr: ModuleExportDescr
	): ModuleExport;
	export function moduleExportDescr(
		type: string,
		index: Index
	): ModuleExportDescr;

	export function getSectionMetadata(
		ast: AST,
		section: string
	): { vectorOfSize: { value: number } };
	export class FuncSignature {
		args: string[];
		result: string[];
	}
	export function moduleContextFromModuleAST(module: Module): {
		getFunction(i: number): FuncSignature;
		getStart(): Index;
	};

	// Node matcher
	export function isGlobalType(n: Node): boolean;
	export function isTable(n: Node): boolean;
	export function isMemory(n: Node): boolean;
	export function isFuncImportDescr(n: Node): boolean;
}

declare module "@webassemblyjs/wasm-parser" {
	export function decode(
		source: string | Buffer,
		options: {
			dump?: boolean;
			ignoreCodeSection?: boolean;
			ignoreDataSection?: boolean;
			ignoreCustomNameSection?: boolean;
		}
	): import("@webassemblyjs/ast").AST;
}

declare module "@webassemblyjs/wasm-edit" {
	export function addWithAST(
		ast: import("@webassemblyjs/ast").AST,
		bin: any,
		newNodes: import("@webassemblyjs/ast").Node[]
	): ArrayBuffer;
	export function editWithAST(
		ast: import("@webassemblyjs/ast").AST,
		bin: any,
		visitors: import("@webassemblyjs/ast").Visitor
	): ArrayBuffer;
}

declare module "webpack-sources" {
	export {
		SourceLike,
		RawSourceMap,
		MapOptions,
		Source,
		RawSource,
		OriginalSource,
		ReplaceSource,
		SourceMapSource,
		ConcatSource,
		PrefixSource,
		CachedSource,
		SizeOnlySource,
		CompatSource,
		util
	} from "webpack-sources/types";
}

type RecursiveArrayOrRecord<T> =
	| { [index: string]: RecursiveArrayOrRecord<T> }
	| Array<RecursiveArrayOrRecord<T>>
	| T;

declare module "eslint-scope/lib/referencer" {
	type Property = import("estree").Property;
	type PropertyDefinition = import("estree").PropertyDefinition;

	class Referencer {
		Property(node: PropertyDefinition | Property): void;
		PropertyDefinition(node: PropertyDefinition): void;
	}
	export = Referencer;
}
