class Box {
	#kept = 7;
	read() { return eval("this.#kept"); }
}
console.log(new Box().read());
