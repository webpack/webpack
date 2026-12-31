type EXPECTED_ANY = any;
type EXPECTED_FUNCTION = Function;
type EXPECTED_OBJECT = object;
// What a `throw` or a rejected promise hands on: any value can be thrown, so
// `unknown` is its real type and the coverage report leaves it out.
type ThrownValue = unknown;

// Ironclad's types, global here so `lib/` needs no import: what each is, and Rust's
// name for it, is in `tooling/ironclad/ironclad.d.ts`.
type i8 = import("./tooling/ironclad/ironclad").i8;
type i16 = import("./tooling/ironclad/ironclad").i16;
type i32 = import("./tooling/ironclad/ironclad").i32;
type i64 = import("./tooling/ironclad/ironclad").i64;
type NonZeroI32 = import("./tooling/ironclad/ironclad").NonZeroI32;
type u8 = import("./tooling/ironclad/ironclad").u8;
type u16 = import("./tooling/ironclad/ironclad").u16;
type u32 = import("./tooling/ironclad/ironclad").u32;
type u64 = import("./tooling/ironclad/ironclad").u64;
type isize = import("./tooling/ironclad/ironclad").isize;
type usize = import("./tooling/ironclad/ironclad").usize;
type f32 = import("./tooling/ironclad/ironclad").f32;
type f64 = import("./tooling/ironclad/ironclad").f64;
type Cell<
	T extends string | number | bigint | boolean | symbol | null | undefined,
	_Lifetime extends string = never
> = import("./tooling/ironclad/ironclad").Cell<T, _Lifetime>;
type RefCell<
	T,
	_Lifetime extends string = never
> = import("./tooling/ironclad/ironclad").RefCell<T, _Lifetime>;
type Borrowed<
	T,
	_Lifetime extends string = never
> = import("./tooling/ironclad/ironclad").Borrowed<T, _Lifetime>;
type MutablyBorrowed<
	T,
	_Lifetime extends string = never
> = import("./tooling/ironclad/ironclad").MutablyBorrowed<T, _Lifetime>;
type Mutable<
	T,
	_Lifetime extends string = never
> = import("./tooling/ironclad/ironclad").Mutable<T, _Lifetime>;
type Owned<
	T,
	_Lifetime extends string = never
> = import("./tooling/ironclad/ironclad").Owned<T, _Lifetime>;
type ReferenceCounted<T> =
	import("./tooling/ironclad/ironclad").ReferenceCounted<T>;
type WeakReference<T> = import("./tooling/ironclad/ironclad").WeakReference<T>;
type RawPointer<T> = import("./tooling/ironclad/ironclad").RawPointer<T>;
type Once<F> = import("./tooling/ironclad/ironclad").Once<F>;
type Move<F> = import("./tooling/ironclad/ironclad").Move<F>;
type Unsafe<T> = import("./tooling/ironclad/ironclad").Unsafe<T>;
type Shared = import("./tooling/ironclad/ironclad").Shared;
type NodeOnly = import("./tooling/ironclad/ironclad").NodeOnly;
type CompiledAs<T, _Compiled> =
	import("./tooling/ironclad/ironclad").CompiledAs<T, _Compiled>;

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
