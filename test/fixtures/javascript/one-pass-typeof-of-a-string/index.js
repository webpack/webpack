var log = [];
function twice(value) {
	return typeof typeof value;
}
function undeclared() {
	return typeof typeof notDeclaredAnywhere;
}
function joined(value) {
	return typeof (value + "px");
}
function called() {
	return typeof (String(log.push(1)) + "");
}
function beforeLet() {
	try {
		return typeof typeof later;
	} catch (error) {
		return error.name;
	}
	let later;
}
console.log(twice(1), undeclared(), joined(2), called(), beforeLet(), log);
