function Loader(src, options) {
	var given = options.timeout,
		timeout = given == null ? 0 : given,
		loose = options.retries,
		retries = loose == 1 ? 0 : loose;
	this.src = src;
	this.timeout = timeout;
	this.retries = retries;
}
var loader = new Loader("a", { timeout: null, retries: 1 });
console.log(loader.timeout, loader.retries);
