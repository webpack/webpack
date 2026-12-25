// A function a call returned stands as an operand, an element or a statement
// only in the parentheses it takes there.
const log = [];
let picked = 0;
const choose = function () {
	if (picked) return picked;
	const made = () => "made";
	return made;
};
log.push(choose()());
picked = 2;
log.push(choose());
function shared() {}
log.push(
	[
		(function () {
			return () => shared;
		})(),
		0
	][0] === shared
);
(() => {
	class Unread {
		static value = [
			0,
			(function () {
				log;
			})()
		][1];
	}
})();
log.push("after");
console.log(log.join());
