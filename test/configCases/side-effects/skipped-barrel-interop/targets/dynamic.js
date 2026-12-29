for (const name of ["default", "a"]) {
	exports[name] = name === "a" ? "a" : { default: "inner", a: "default a" };
}
