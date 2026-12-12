it("keeps custom checks and changed options out of the thread cache", () => {
	const value = require("./value.txt");

	expect(value).toEqual({
		initialName: "value",
		checkRan: true,
		checkError: "custom check ran",
		mutationRejected: true,
		permissiveCheckRan: true,
		permissiveCheckAccepted: true,
		noCheckRejected: true,
		thread: true
	});
});
