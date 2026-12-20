let a = 1;
export { a };
let b = 2;
export { b };
let c = 3;
export { c };
export function bump() {
	a++;
	b += 2;
	c += 3;
}
console.log(a, b, c);
bump();
console.log(a, b, c);
