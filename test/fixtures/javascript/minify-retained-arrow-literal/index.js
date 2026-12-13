const g = () => y;
globalThis.evaluate = g;
try {
	console.log(g());
} catch (error) {
	console.log(error.name);
}
const y = 3;
console.log(y, g());
