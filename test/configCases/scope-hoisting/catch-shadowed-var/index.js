import { d, dOnly } from "./dep";

var error = 1;
var seen;
try {
	throw new Error("index");
} catch (error) {
	var error = 2;
	seen = error;
}

var readLater;
try {
	throw new Error("nested");
} catch (only) {
	if (true) {
		var only = "caught";
		readLater = () => only;
	}
}

it("keeps a var inside catch bound to the catch parameter of the same name", () => {
	expect(d).toBe(3);
	expect(dOnly).toBe("dep");
	expect(error).toBe(1);
	expect(seen).toBe(2);
	expect(only).toBe(undefined);
	expect(readLater()).toBe("caught");
});
