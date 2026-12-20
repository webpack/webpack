function* values(flag) {
	return flag ? void (yield "left") : void (yield "right");
}

for (var flag of [false, true]) {
	var iterator = values(flag);
	console.log(JSON.stringify(iterator.next()));
	console.log(JSON.stringify(iterator.next("resume")));
}
