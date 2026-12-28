class Client {
	get!: Handler
	set: Handler
	static?: Handler
	delete!: Handler
	static get: Handler
	static set?: Handler
	method(value: string) {}
}
class Edges {
	get: string
	["computed"] = 1
	set?: number
	#hidden = 2
	static!: string
	*items() {}
	get?: string = "own"
	set: string;
	async: string
	last() {}
	static: string
}
