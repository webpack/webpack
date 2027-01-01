import value0 from "./importer?0";
import value1 from "./importer?1";
import value2 from "./importer?2";
import value3 from "./importer?3";
import value4 from "./importer?4";
import value5 from "./importer?5";
import value6 from "./importer?6";
import value7 from "./importer?7";
import value8 from "./importer?8";
import value9 from "./importer?9";

it("should read the barrel from every importer", () => {
	expect([
		value0,
		value1,
		value2,
		value3,
		value4,
		value5,
		value6,
		value7,
		value8,
		value9
	]).toEqual(Array.from({ length: 10 }, () => "value"));
});
