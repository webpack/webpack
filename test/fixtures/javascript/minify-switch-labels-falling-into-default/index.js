function kindOf(kind) {
	switch (kind) {
		case "object":
			return 1;
		case "string":
		case "number":
		case 3:
			return 0;
		default:
			return 0;
	}
}
function trailing(kind) {
	switch (kind) {
		case "object":
			return 1;
		default:
			return 0;
		case "late":
	}
}
function isObject(kind) {
	switch (kind) {
		case "object":
			return true;
		default:
			return false;
	}
}
function leafOf(kind) {
	switch (kind) {
		case "object":
			console.log("object");
			break;
		case "string":
		case "number":
			console.log("leaf");
			break;
		default:
			console.log("leaf");
	}
}
function laterMatch(kind) {
	switch (kind) {
		case "string":
			return 0;
		default:
			return 0;
		case "string2":
			return 2;
	}
}
for (const kind of ["object", "string", "number", 3, "string2", "other"]) {
	console.log(kindOf(kind), trailing(kind), isObject(kind), laterMatch(kind));
	leafOf(kind);
}
