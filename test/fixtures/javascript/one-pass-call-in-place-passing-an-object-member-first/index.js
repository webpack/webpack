this.g = 1;
function run() {
	{
		var p = (function () {
			g;
		})(5, (({ "": g })[this]));
	}
}
run();
console.log(g);
