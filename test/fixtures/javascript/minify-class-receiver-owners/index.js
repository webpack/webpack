var label = "global";
class Box {
	static label = "class";
	static read = () => this.label;
	label = "instance";
	read = () => this.label;
}
console.log(Box.read(), new Box().read(), this.label);
