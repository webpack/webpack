(function () {
	class Widget {
		render() {
			var self = Widget;
			console.log("rendered");
		}
	}
	setTimeout(function () { new Widget().render(); }, 0);
})();
try {
	class Heritage extends (function () { return Heritage; })() { method() {} }
} catch (error) { console.log(error.name); }
try {
	class Key { [(function () { return Key; })()]() {} method() {} }
} catch (error) { console.log(error.name); }
class Changed { read() { var self = Changed; return self; } }
var Original = Changed;
Changed = null;
console.log(new Original().read() === Original);
