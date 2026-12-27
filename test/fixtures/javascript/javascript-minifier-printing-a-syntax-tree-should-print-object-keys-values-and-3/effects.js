var events = [];
console.log(
	"keys",
	Object.keys({
		...{
			[(events.push("key"), "a")]: (events.push("value"), 1),
			get b() {
				events.push("get");
				return 2;
			}
		}
	}).join()
);
console.log(
	"separator",
	Object.keys({ ...{ c: 1 } }).join((events.push("separator"), "|"))
);
console.log("extra", Object.keys({ ...{ d: 1 } }, events.push("extra")).join());
console.log("optional", Object.keys({ ...{ e: 1 } }).join?.());
console.log("effects", events.join("|"));
