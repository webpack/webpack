console.throwAt = "convert-left";
try {
	const discarded = { [console.value("left") <= console.value("right")]: 0 };
	console.log("done");
} catch (error) {
	console.log(error.constructor === Error, error.name, error.message);
}
