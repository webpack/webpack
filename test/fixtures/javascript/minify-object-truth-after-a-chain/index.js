function isRecord(value, kind) {
	return kind !== 1 && typeof value === "object" && value !== null;
}
function isOther(value, kind) {
	return kind === 1 || typeof value !== "object" || value === null;
}
function mixed(value, kind) {
	return (kind || typeof value === "object") && value !== null;
}
var values = [null, {}, 0, "s", undefined];
var log = [];
for (var i = 0; i < values.length; i++) {
	log.push(isRecord(values[i], 0), isOther(values[i], 0), mixed(values[i], 1));
	if (i > 0 && typeof values[i] === "object" && values[i] !== null) log.push("record");
}
console.log(log.join());
