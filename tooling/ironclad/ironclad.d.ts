/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

// Every type Ironclad compiles by, for any TypeScript project: `import type { i32,
// Borrowed } from ".../tooling/ironclad/ironclad"`, or `@import` in JSDoc. Each is
// the plain type to TypeScript; webpack's `declarations.d.ts` makes them global.

// The number types: what each holds on Node.js, and the width the compiler gives it.
export type i8 = number;
export type i16 = number;
export type i32 = number;
export type i64 = bigint;
/** An `i32` that is never `0`, Rust's `NonZero`: `NonZeroI32 | null` keeps `0` for `null`. */
export type NonZeroI32 = number;
export type u8 = number;
export type u16 = number;
export type u32 = number;
export type u64 = bigint;
export type isize = number;
export type usize = number;
export type f32 = number;
export type f64 = number;

// Ownership, Rust's references and smart pointers. A value with none of these is
// owned by who made it, and a parameter takes it over.
declare const interiorMutableBrand: unique symbol;

/** Rust's `Cell`: a string, number or boolean field written through a borrow, `done: Cell<boolean>`. */
export type Cell<
	T extends string | number | bigint | boolean | symbol | null | undefined,
	_Lifetime extends string = never
> = T & {
	readonly [interiorMutableBrand]?: true;
};
/** Rust's `RefCell`: any other field, or a module's variable, written through a borrow. */
export type RefCell<T, _Lifetime extends string = never> = T & {
	readonly [interiorMutableBrand]?: true;
};

type InteriorMutableKeys<T> = {
	[K in keyof T]-?: NonNullable<T[K]> extends {
		readonly [interiorMutableBrand]?: true;
	}
		? K
		: never;
}[keyof T];
// A primitive, branded `number & { … }` too, a function, typed array or `RegExp` is
// kept: none has a read-only form, nor tells what writes.
/** Rust's `&T`: read, all the way down, and given back. `Borrowed<T, "a">` is `&'a T`. */
export type Borrowed<T, _Lifetime extends string = never> = T extends
	| string
	| number
	| bigint
	| boolean
	| symbol
	| null
	| undefined
	| ((...args: never[]) => unknown)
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
/** Rust's `&mut T`: written and given back. */
export type MutablyBorrowed<T, _Lifetime extends string = never> = T;
/** Rust's `let mut`: a variable that is assigned again, or written through. */
export type Mutable<T, _Lifetime extends string = never> = T;
/** A parameter that takes the value over, Rust's default, written out. */
export type Owned<T, _Lifetime extends string = never> = T;
/** Rust's `Rc<T>`: one of many owners, the last of which frees the value. */
export type ReferenceCounted<T> = T;
/** Rust's `Weak<T>`: knows the value and does not keep it alive, a child's `parent`. */
export type WeakReference<T> = T;
/** Rust's `*mut T`: what another owns, never freed or checked through it. */
export type RawPointer<T> = T;
/** Rust's `FnOnce`: a callback called at most once. */
export type Once<F> = F;
/** Rust's `move ||`: a closure that owns what it captures, written on its cast. */
export type Move<F> = F;
/** Rust's `unsafe { … }` around a whole body: what a function that changes a `static mut` gives, `@returns {Unsafe<void>}`. */
export type Unsafe<T> = T;
/** A class whose every instance is counted as `ReferenceCounted<T>` is: `implements Shared`. */
export interface Shared {}
/** A class only Node.js runs, left out of compiled code as Rust's `#[cfg]` does: `implements NodeOnly`. */
export interface NodeOnly {}
/**
 * `T` to TypeScript and another type to Ironclad: a tree node is its id,
 * `CompiledAs<Node, number>`, a function's result a constant, `CompiledAs<boolean, false>`.
 */
export type CompiledAs<T, _Compiled> = T;
