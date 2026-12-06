var flag = 1;
var log = [];
function load() {
	log.push("load");
	return null;
}
function missing() {
	const value = load();
	return value === (flag ? void 0 : void 0) || value === null;
}
function present() {
	const value = load();
	return value !== (flag ? void 0 : void 0) && value !== null;
}
console.log(missing(), present(), log.join());
