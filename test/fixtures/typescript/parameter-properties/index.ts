class Point {
	constructor(public x: number, private readonly y = 1, protected z?: string, readonly w: Array<number> = []) {}
}
class Derived extends Point {
	constructor(override x: number, public override readonly y: number, plain, readonly) { super(x); }
}
