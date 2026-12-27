var converted = 0;
var object = {
	valueOf: function () {
		converted++;
		return 1;
	}
};
function run(a) {
	void ((a | object) * 0, 0);
}
run(2);
console.log(converted);
