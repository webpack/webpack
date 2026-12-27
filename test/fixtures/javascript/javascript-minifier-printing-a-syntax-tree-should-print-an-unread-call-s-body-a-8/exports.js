export function scalar(a) {
	if (a) return "yes";
	return "no";
}
console.log(scalar(1), scalar(0), scalar.name);
export const identity = scalar;
console.log(identity === scalar);
