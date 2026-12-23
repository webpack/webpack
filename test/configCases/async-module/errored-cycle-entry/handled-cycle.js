import("./cycle.js").catch((err) => {
	console.log(`handled: ${err.message}`);
});
