try {
	console.log([[1, 2], , [3, 4]][1][1] + 1);
} catch (error) {
	console.log(error.name);
}
try {
	console.log([1, , 3][1].x);
} catch (error) {
	console.log(error.name);
}
console.log([1, , 3][1], [, 1][0]);
