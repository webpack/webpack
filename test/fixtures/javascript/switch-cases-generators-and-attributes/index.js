import data from "./data.json" with { type: "json" };
import "./side-effect.json" with { type: "json" };
export * from "./all.json" with { type: "json" };
export { name } from "./named.json" with { type: "json", other: "value" };
switch (value) {
	case 1:
		first();
		second();
		break;
	case 2:
	case 3: {
		third();
	}
	case 4:
		{
			fourth();
		}
		break;
	case 5:
		switch (other) {
			case 6:
				inner({ name: value, another: other });
		}
	case 7:
	default:
		last();
}
class Generators {
	*first() {}
	async *second() {}
	static *[third]() {}
	static async *#fourth() {}
	*"fifth name"() {}
	async sixth() {}
}
({ *first() {}, async *second() {}, *[third]() {} });
