abstract class Shape<T> extends Base.Inner<T> implements A, B.C<T> {
	private a: string;
	protected static readonly b?: number = 1;
	declare c!: string;
	static #d: T;
	[key: string]: any;
	static readonly [key: string]: any;
	abstract e: string;
	abstract get f(): T;
	abstract set f(value: T);
	protected abstract g?(): void;
	constructor();
	constructor(x?: T) { super(); }
	async *h<U>(x: U): AsyncGenerator<U> {}
	static override i(this: T): void;
	static override i(): void {}
	#j(): void;
	#j(x?) {}
	readonly; declare; abstract; static; public() {}
	static { let y: T; }
}
declare abstract class Ambient { #k(): void; constructor(x: string); }
class Called extends mixin<T>(Base) {}
const instantiated = new Map<string, Set<number>>, made = new Box<T>();
const chain = a?.b!.c<T>(), other = (a?.b)!.c, whole = a?.<T>(b), tagged = tag<T>`x`;
const reference = make<T>, optional = make<T>?.();
export default abstract class {}
