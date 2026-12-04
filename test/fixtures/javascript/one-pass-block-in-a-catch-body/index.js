var log = [];
function fail() {
	throw new Error("x");
}
function plain() {
	try {
		fail();
	} catch (error) {
		log.push(1);
		{
			log.push(error.message);
		}
	}
}
function folded() {
	try {
		fail();
	} catch (error) {
		log.push(2);
		{
			let size = log.length;
			log.push(size);
		}
	}
}
function shadowed() {
	try {
		fail();
	} catch (error) {
		{
			let error = "inner";
			log.push(error, typeof error);
		}
		log.push(error.message);
	}
}
plain();
folded();
shadowed();
console.log(log);
