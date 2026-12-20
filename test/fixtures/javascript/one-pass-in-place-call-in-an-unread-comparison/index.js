var log = [];
function a() {
	log.push("a");
	return 1;
}
1, (function () {
	log.push("iife");
})() == a();
console.log(log.join());
