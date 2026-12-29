exports.config = {
	port: 8080,
	add(value) {
		return this.port + value;
	},
	getPort() {
		return this.port;
	}
};
