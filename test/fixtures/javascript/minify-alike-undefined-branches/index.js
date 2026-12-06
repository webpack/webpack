function nothing(flag) {
	return flag ? void 5 : void 0;
}
function early(flag, log) {
	if (flag) return flag ? void 0 : void 0;
	log.push("late");
}
var log = [];
console.log(nothing(1), nothing(0), early(1, log), early(0, log), log.join());
