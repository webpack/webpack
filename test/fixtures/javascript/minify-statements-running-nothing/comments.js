console.log("before");
/*! kept negation */ !(function (...rest) {
	rest.push(2);
	console.log("commented", rest.join());
})();
console.log("after");
