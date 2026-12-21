var error = 3;
try {
	throw new Error("f");
} catch (error) {
	var error = 4;
}

export const d = error;
