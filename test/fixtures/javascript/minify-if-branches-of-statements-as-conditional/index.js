var log = [];
function parse(win, data) {
	var xml;
	if (win.parser) {
		xml = win.parser(data);
	} else {
		xml = { data: data };
		xml.async = "false";
		log.push(xml.data);
	}
	return xml;
}
function nothing() {}
function run(flag) {
	if (flag) {
		nothing();
		log.push("on");
	} else {
		log.push("off");
		log.push(flag);
	}
}
run(1);
run(0);
console.log(parse({}, "d"), parse({ parser: String }, 1), log.join());
