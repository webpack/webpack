import update from "../../update.esm";
import * as text from "./text.txt";
import * as named from "./named";

/**
 * @param {{ default: unknown }} namespace a whole namespace object
 * @returns {unknown} its default export
 */
const readDefault = (namespace) => namespace.default;

it("should auto-import a fresh namespace of a non-harmony module on accept", (done) => {
	expect(readDefault(text)).toBe("version 1\n");
	expect(/** @type {{ value: number }} */ (readDefault(named)).value).toBe(1);
	expect(named.value).toBe(1);
	import.meta.webpackHot.accept(["./text.txt", "./named"], () => {
		expect(readDefault(text)).toBe("version 2\n");
		expect(/** @type {{ value: number }} */ (readDefault(named)).value).toBe(2);
		expect(named.value).toBe(2);
		done();
	});
	NEXT(update(done));
});
