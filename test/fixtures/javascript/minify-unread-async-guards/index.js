const events = [];
(async () => await { then(resolve) { events.push("thenable"); resolve(1); } })().then(value => events.push(value));
(async () => { throw Error("reject"); })().catch(error => events.push(error.message));
(async (value = events.push("default")) => await 1)();
(async () => await console.log("call"))();
(async () => 42)().then(value => events.push(value));
Promise.resolve().then(() => Promise.resolve()).then(() => console.log(events.join(",")));
