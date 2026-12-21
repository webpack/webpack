try {
	(() => ({ a: 1 }))().a`tag${console.log("substitution")}`;
} catch (error) {
	console.log(error.name);
}
