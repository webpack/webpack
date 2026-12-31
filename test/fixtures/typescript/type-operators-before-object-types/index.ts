function keys(a: keyof { b: 1 } = "b", c: d | readonly { e: 1 }[] = []): keyof { f: 1 } {
	return "f";
}
const arrow = (): readonly { a: 1 }[] => [];
let annotated: keyof /* any key */ { a: 1 } = "a";
const asserted = b as keyof { a: 1 };
class A {
	b: keyof {} = c;
	d(): e & keyof { f: 1 } {
		return g;
	}
}
