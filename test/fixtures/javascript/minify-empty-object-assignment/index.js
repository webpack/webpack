({} = (console.log("effect"), {}));

for (const value of [null, undefined]) {
	try {
		({} = (console.log(value), value));
		console.log("unexpected");
	} catch (error) {
		console.log(error.name);
	}
}
