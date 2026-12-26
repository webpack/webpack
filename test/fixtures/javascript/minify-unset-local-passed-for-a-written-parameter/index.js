const log = [];
function sets(value) {
	var unset;
	(function (parameter) {
		return (parameter = value);
	})(unset);
}
function counts() {
	var unset;
	(function (parameter) {
		parameter++;
	})(unset);
	log.push(typeof unset);
}
sets(1);
counts();
console.log(log.join(), typeof unset);
