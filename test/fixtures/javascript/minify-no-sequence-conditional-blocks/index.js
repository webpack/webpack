function run(test) {
	if (test) {
		console.log("then");
		console.log("tail");
	} else {
		console.log("else");
	}
}
run(true);
run(false);

function guarded(test) {
	if (test) {
		console.log("before class");
		(class extends missingConstructor { static value = void 0; });
	} else {
		console.log("after class");
	}
}
try {
	guarded(true);
} catch (error) {
	console.log(error.name);
}
guarded(false);
