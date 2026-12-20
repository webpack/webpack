class C {
	m?(): import("./a1.ts").T;
	n?<T>(x: import("./a2.ts").T): T;
	[Symbol.iterator]?(): import("./a3.ts").T;
	p = Math.random() < 2 ? (import("./v1.ts")) : null;
	q = 1
	r?(): import("./a4.ts").T;
	s = Math.random() < 2
		? (import("./v2.ts"))
		: null;
	t = true ?(import("./v3.ts")) : null;
}
new C();
