export let ratio = 2;
let scale = 3;
console.log(ratio * scale);
export function offsets(index) {
	return [(index << 2) + 0, 0 + (index & 3), (index >> 1) - 0];
}
console.log(offsets(5));
