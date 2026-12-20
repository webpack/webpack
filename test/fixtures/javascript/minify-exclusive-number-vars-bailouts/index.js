function keepArguments() {
	if (a) if (b) var arguments = 1; else var right = 2;
	return arguments + right;
}
function keepOtherLeaf() {
	if (a) if (b) var left = 1; else if (c) var right = 2; else var other = 3;
	return left + right;
}
function keepAssignments() {
	if (a) if (b) var left = 1; else if (c) var right = 2; else left = 3, right = 4;
	return left + right;
}
function keepClassKey() {
	if (class {
		static [{ toString() { left = 3; right = 4; return "key"; } }]() {}
	}) if (b) var left = 1; else var right = 2;
	return left + right;
}

var a = true, b, c;
for (b of [false, true]) for (c of [false, true]) {
	console.log(keepArguments(), keepOtherLeaf(), keepAssignments(), keepClassKey());
}
