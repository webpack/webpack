function test() {
	const key = "a";
	let order = "";
	switch (key) {
		case order = "b":
		default:
		case (order += "c", key):
		case order = "never":
	}
	console.log(order);
}
function shadow() {
	const key = true;
	try {
		switch (key) {
			case key:
				let key;
		}
	} catch (error) {
		console.log(error.name);
	}
}
test();
shadow();
