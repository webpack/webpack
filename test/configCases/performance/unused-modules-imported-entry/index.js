// eslint-disable-next-line no-unused-vars
import { value } from "./second";

it("should report an entry another entry imports for nothing", () => {
	expect(global.__SECOND_RAN__).toBe(true);
});
