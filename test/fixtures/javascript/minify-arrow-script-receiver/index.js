var label = "script";
var read = () => this.label;
var receiver = {
	label: "method",
	read() {
		return (() => this.label)();
	}
};
console.log(read(), receiver.read());
