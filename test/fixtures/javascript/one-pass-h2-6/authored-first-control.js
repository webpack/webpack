try {
	(0, console.log)("6b", "3z");
} catch (error) {
	console.record(error.name, error.message);
}
