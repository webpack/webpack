function run(body) {
	body();
}
run(() => {
	let value;
	({ [/a/.source]: value = /b/.source } = {});
	console.log(value);
	({ ["E"]: value } = { E: "c" });
	console.log(value);
});
