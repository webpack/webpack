function useAsService(app, name) {
	if (name === "serverAuth") {
		return null;
	}
	var useService = name;
	return useService;
}
function check(value) {
	if (value === 1) throw new Error("one");
	let alias = value;
	return alias + 1;
}
console.log(useAsService(0, "auth"), useAsService(0, "serverAuth"), check(2));
