/** What Node.js strips: types of every kind, around code that shows where one was. */
import type { Named, Reader } from "./files/names.ts";
import {
	type Named as Other,
	greet,
	Person,
	count,
	bump
} from "./files/names.ts";
import whole, * as names from "./files/names.ts";
import * as plain from "./files/plain.js";
import { shout } from "./files/plain.js";

type Json = null | boolean | number | string | Json[] | { [key: string]: Json };
type Mapped<T> = { readonly [K in keyof T]?: T[K] };
type Chosen<T> = T extends (infer U)[] ? U : never;
interface Box<T extends Json = string> {
	readonly value: T;
	name?: string;
	read(this: Box<T>, at?: number): T;
	[extra: string]: unknown;
}
declare const missing: number;
declare function nowhere(a: string): void;
declare global {
	interface Window {
		none: string;
	}
}

abstract class Base<T> implements Iterable<T> {
	protected abstract readonly kind: string;
	private static made = 0;
	readonly items: T[] = [];
	declare ghost: string;
	#secret?: string = "kept";
	definite!: number;
	constructor() {
		Base.made++;
	}
	abstract size(): number;
	public static total(): number {
		return Base.made;
	}
	get secret(): string | undefined {
		return this.#secret;
	}
	*[Symbol.iterator](): Generator<T, void, unknown> {
		yield* this.items;
	}
	add(item: T): this;
	add(item: T, times: number): this;
	add(item: T, times = 1): this {
		for (let i = 0; i < times; i++) this.items.push(item);
		return this;
	}
}
class List extends Base<number> {
	protected override readonly kind = "list";
	override size(): number {
		return this.items.length;
	}
	describe(): string {
		return `${this.kind} ${this.size()}`;
	}
}

function overloaded(a: string): string;
function overloaded(a: number, b?: number): number;
function overloaded(a: string | number, b: number = 2): string | number {
	return typeof a === "string" ? a + a : a * b;
}
const identity = <T>(value: T): T => value;
const generic = async <T extends Json>(value: T): Promise<T> => value;
function isText(value: unknown): value is string {
	return typeof value === "string";
}
function assertText(value: unknown): asserts value is string {
	if (!isText(value)) throw new TypeError("no text");
}

export const classes = () => {
	const list = new List().add(3).add(4, 2);
	return [
		[...list],
		list.describe(),
		list.secret,
		List.total(),
		Object.keys(list),
		"ghost" in list,
		"definite" in list
	];
};
export const functions = async () => [
	overloaded("a"),
	overloaded(3),
	overloaded(3, 5),
	identity<number>(4),
	await generic<string>("later"),
	isText("a"),
	((a: number, ...rest: number[]): number => a + rest.length)(1, 2, 3),
	function (this: { by: number }, a: number) {
		return this.by * a;
	}.call({ by: 3 }, 4),
	identity.length,
	overloaded.name
];
export const refused = () => assertText(1);
export const casts = () => {
	const value = { a: { b: [1, 2] } } as const;
	const loose = value as unknown as { a?: { b?: number[] } };
	const box = { value: "x" } satisfies { value: string };
	let written = 1 as number;
	(written as number) = 5;
	written!++;
	const maybe: { deep?: { list: number[] } } | undefined = undefined;
	return [
		loose.a!.b![1]!,
		box.value,
		written,
		maybe?.deep!.list,
		(value as any).a.b.length < 3,
		new Map<string, number>([["a", 1]]).size
	];
};
export const breaks = () => {
	let order = "";
	type Local = number;
	const first = order as string;
	(() => {
		order += "a";
	})();
	let second: Local;
	(second = 3) as Local;
	return [first, order, second];
};
export const modules = () => {
	const person: Named & Other = new Person("Ann", 3);
	const reader: Reader = (at) => at + 1;
	bump();
	return [
		greet(person),
		reader(1),
		count,
		names.count,
		whole,
		shout("a"),
		plain.default.shout("b"),
		Object.keys(names)
	];
};
export type { Named } from "./files/names.ts";
export { count as total } from "./files/names.ts";
export type Everything = Mapped<Box> | Chosen<string[]>;
