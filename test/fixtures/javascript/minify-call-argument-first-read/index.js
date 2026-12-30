function invoke() {
	console.log(read(1));
}
try {
	invoke();
} catch (error) {
	console.log(error.name);
}
let read = function () {
	var local = 1;
	return local;
};
invoke();
