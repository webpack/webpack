class Accessors {
	set!: string
	other() {}
}
class Annotated {
	get: string
	name() { return 1; }
	set?: {
		a: string
	}
	1() {}
	static: number
	["computed"]() {}
}
class Generators {
	get: string
	*a() {}
	static?: string
	*b() {}
}
class Statics {
	static static?: string
	c() {}
	static get: string
	d() {}
	private set: string
	private e() {}
}
class Separated {
	get?;
	set: string;
	static?: number = 1
	f() {}
}
class Last {
	get?: string
}
