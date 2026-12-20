import url from "./file.txt";

it("uses the inline digest in the public URL", () => {
	expect(url).toBe("/cdn/Mzylhyj0/333ca587.txt");
});
