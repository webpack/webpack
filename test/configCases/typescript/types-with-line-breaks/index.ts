// type parameters on their own lines, as Prettier breaks long ones
function returned() {
	return <
		First extends string,
		Second extends number
	>(first: First, second: Second) => `${first}${second}`;
}

const thrown = () => {
	throw <
		Value
	>(value: Value) => value;
};

function* yielded() {
	yield <
		Value
	>(value: Value) => value;
}

// fields without a `;` whose names are modifiers in front of a next member
class Client {
	get!: () => string
	post = "post"
	set: number
	size(value: number) {
		return value;
	}
	static: boolean
	count = 1
}

it("returns, throws and yields a generic arrow with broken type parameters", () => {
	expect(returned()("a", 1)).toBe("a1");
	let error: any;
	try {
		thrown();
	} catch (err) {
		error = err;
	}
	expect(error(2)).toBe(2);
	expect(yielded().next().value!(3)).toBe(3);
});

it("keeps fields named get, set and static", () => {
	const client = new Client();
	expect(Object.keys(client)).toEqual(["get", "post", "set", "static", "count"]);
	expect(client.size(4)).toBe(4);
	expect("count" in Client).toBe(false);
});
