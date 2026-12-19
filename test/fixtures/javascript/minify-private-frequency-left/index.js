class Box {
	#aaaaaaaaaaaaaaaaaaaaaaaaaaaa = 7;
	read() {
		const value = this.#aaaaaaaaaaaaaaaaaaaaaaaaaaaa;
		return value;
	}
}
console.log(new Box().read());
