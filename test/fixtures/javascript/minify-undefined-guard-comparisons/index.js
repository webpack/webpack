function inspect() {
	var missing;
	if (missing) return missing.value;
	return [missing == null, undefined === missing, !missing, missing || "default"];
}
console.log(inspect(), inspect());
