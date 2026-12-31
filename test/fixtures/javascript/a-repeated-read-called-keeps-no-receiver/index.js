const owner = {
	method() {
		console.log(this === owner);
	}
};
function call() {
	var value = owner.method;
	return (value || value)();
}
function tag() {
	var value = owner.method;
	return (value && value)`text`;
}
function type() {
	var value = missing;
	return typeof (value || value);
}
call();
tag();
try {
	console.log(type());
} catch (error) {
	console.log(error.name);
}
