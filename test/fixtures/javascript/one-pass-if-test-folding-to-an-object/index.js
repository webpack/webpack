function pick(role, grant, deny) {
	const roles = { admin: 1 };
	if (!!roles[role]) grant();
	else deny();
}
function measure(a, b) {
	const limit = "1/;console.log('text ran');//";
	if (!!({ w: 800 } / limit)) a();
	else b();
}
pick("guest", () => console.log("grant"), () => console.log("deny"));
pick("admin", () => console.log("grant"), () => console.log("deny"));
measure(() => console.log("a"), () => console.log("b"));
