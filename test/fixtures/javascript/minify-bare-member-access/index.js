function check() {
	var local;
	console.log("before");
	local.missing;
}
try {
	check();
} catch (error) {
	console.log(error.name);
}
