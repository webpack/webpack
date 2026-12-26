// A class nobody reads stays where what it extends is known to be no
// constructor: defining it throws.
const defines = (define) => {
	try {
		define();
		return "defined";
	} catch (error) {
		return error.name;
	}
};
say(defines(() => { class Unread extends Array(6) {} }));
say(defines(() => { class Unread extends Object.keys({}) {} }));
say(defines(() => { class Unread extends new Map() {} }));
say(defines(() => { class Unread extends Object(Array) {} }));
say(defines(() => { class Unread extends Array {} }));
// `unsafe` assumes that any other value is a constructor.
say(defines(() => { class Unread extends say {} }) !== "");
