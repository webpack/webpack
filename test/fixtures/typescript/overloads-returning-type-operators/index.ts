class A {
	a(): keyof { b: number };
	a(): c | readonly { b: number }[]
	a(): keyof /* any */ { b(): c } {
		return d;
	}
}
function e(): keyof { b: number };
function e(): keyof { b: number } {
	return "b";
}
