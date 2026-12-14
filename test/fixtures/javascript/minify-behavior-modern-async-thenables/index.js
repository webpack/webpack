const events = [];
function thenable(value) {
	return {
		get then() {
			events.push("get then:" + value);
			return function (resolve, reject) {
				events.push("call then:" + value);
				resolve(value);
				reject(new Error("ignored"));
				throw new Error("ignored");
			};
		}
	};
}
async function run() {
	try {
		events.push("start");
		const value = await thenable(2);
		events.push("await:" + value);
		return thenable(3);
	} finally { events.push("finally"); }
}
const result = run();
events.push("after call");
Promise.resolve().then(() => events.push("tick"));
result.then(value => console.log(value, events.join("|")));
