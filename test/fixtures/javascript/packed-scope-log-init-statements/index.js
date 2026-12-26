const value = globalThis.v1;
export const first = value;
export function hoisted() {
	var scoped = first;
	return scoped;
}
export class Point {}
let count = 0
var unterminated
[1].forEach((n) => {
	count += n;
});
if (count) {
	const local = 1;
	var nested = local;
}
export async function later() {}
if (count) {
	function local() {}
	local();
}
for (index = 0; index < 1; index++) count++;
try {
	count++;
} finally {
	count++;
}
export default count + 1;
