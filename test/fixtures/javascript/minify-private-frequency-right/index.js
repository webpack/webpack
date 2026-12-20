class Box {
	#zzzzzzzzzzzzzzzzzzzzzzzzzzzz = 7;
	read() {
		const value = this.#zzzzzzzzzzzzzzzzzzzzzzzzzzzz;
		return value;
	}
}
console.log(new Box().read());
