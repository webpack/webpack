try {
	A.constructor(1, BigInt(2), 3);
} catch (error) {
	console.log(error.name, error.message);
}
