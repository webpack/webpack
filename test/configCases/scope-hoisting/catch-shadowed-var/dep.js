var error = 3;
try {
	throw new Error("dep");
} catch (error) {
	var error = 4;
}
var only = "dep";
export const d = error;
export const dOnly = only;
