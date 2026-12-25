import * as values from "./module";

it("should give most exports a one-character name and keep every name distinct", () => {
	const used = [values.value0(), values.value1(), values.value2(), values.value3(), values.value4(), values.value5(), values.value6(), values.value7(), values.value8(), values.value9(), values.value10(), values.value11(), values.value12(), values.value13(), values.value14(), values.value15(), values.value16(), values.value17(), values.value18(), values.value19(), values.value20(), values.value21(), values.value22(), values.value23(), values.value24(), values.value25(), values.value26(), values.value27(), values.value28(), values.value29(), values.value30(), values.value31(), values.value32(), values.value33(), values.value34(), values.value35(), values.value36(), values.value37(), values.value38(), values.value39(), values.value40(), values.value41(), values.value42(), values.value43(), values.value44(), values.value45(), values.value46(), values.value47(), values.value48(), values.value49(), values.value50(), values.value51(), values.value52(), values.value53(), values.value54(), values.value55(), values.value56(), values.value57(), values.value58(), values.value59(), values.value60(), values.value61(), values.value62(), values.value63(), values.value64(), values.value65(), values.value66(), values.value67(), values.value68(), values.value69(), values.value70(), values.value71(), values.value72(), values.value73(), values.value74(), values.value75(), values.value76(), values.value77(), values.value78(), values.value79()];
	expect(used).toEqual(Array.from({ length: 80 }, (_, i) => i));
	const names = Object.keys(require.cache[values.moduleId].exports);
	expect(new Set(names).size).toBe(81);
	const lengths = names.map((name) => name.length);
	// 54 one-character names exist, so the rest take two characters
	expect(lengths.filter((length) => length === 1).length).toBeGreaterThan(40);
	expect(lengths.filter((length) => length === 1).length).toBeLessThan(55);
	expect(Math.max(...lengths)).toBe(2);
});
