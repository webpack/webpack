import fs from "fs";
import path from "path";
import png from "../_images/file.png";

it("should include outputPath and empty publicPath in AssetGenerator hash", () => {
	if (__STATS_I__ === 0) {
		expect(
			__STATS__.children[0].assets.some((a) => a.name === "dir-a/file.png")
		).toBe(true);
		expect(
			__STATS__.children[1].assets.some((a) => a.name === "dir-b/file.png")
		).toBe(true);
		expect(__STATS__.children[0].hash).not.toBe(__STATS__.children[1].hash);
	} else if (__STATS_I__ === 2) {
		expect(png).toBe("file.png");
	} else if (__STATS_I__ === 3) {
		expect(png).toBe("/cdn/file.png");
	} else if (__STATS_I__ === 4) {
		expect(png).toBe("/cdn/file.png");
	} else if (__STATS_I__ === 5) {
		expect(png).toBe("/cdn/x/file.png");
	} else if (__STATS_I__ === 6) {
		expect(__STATS__.children[6].errors).toHaveLength(0);
		expect(
			__STATS__.children[6].assets.some((a) =>
				/^[a-f0-9]+\/file\.png$/.test(a.name)
			)
		).toBe(true);
	} else if (__STATS_I__ === 7) {
		expect(png).toBe("/cdn/a.png");
	} else if (__STATS_I__ === 8) {
		expect(png).toBe("/cdn/x/a.pnga.png");
	} else if (__STATS_I__ === 9) {
		expect(__STATS__.children[9].errors).toHaveLength(0);
		expect(
			__STATS__.children[9].assets.some((a) =>
				/^[a-f0-9]+\/file\.png$/.test(a.name)
			)
		).toBe(true);
	} else if (__STATS_I__ === 10) {
		expect(__STATS__.children[10].errors).toHaveLength(0);
		expect(
			__STATS__.children[10].assets.some((a) =>
				/^[a-f0-9]+\/file\.png$/.test(a.name)
			)
		).toBe(true);
	} else if (__STATS_I__ === 11) {
		expect(__STATS__.children[11].errors).toHaveLength(0);
		expect(
			__STATS__.children[11].assets.some((a) =>
				/^[a-f0-9]+-alt\/file\.png$/.test(a.name)
			)
		).toBe(true);
	} else if (__STATS_I__ === 12) {
		expect(png).toBe("xa.png");
		expect(
			__STATS__.children[12].assets.some((a) => a.name === "xa.png")
		).toBe(true);
	} else if (__STATS_I__ === 13) {
		expect(png).toBe("xa.png");
		expect(
			__STATS__.children[13].assets.some((a) => a.name === "a.png")
		).toBe(true);
	} else if (__STATS_I__ === 14) {
		expect(png).toBe("x/a/b.png");
		expect(
			__STATS__.children[14].assets.some((a) => a.name === "b.png")
		).toBe(true);
	} else if (__STATS_I__ === 15) {
		expect(png).toBe("x/a/b.png");
		expect(
			__STATS__.children[15].assets.some((a) => a.name === "a/b.png")
		).toBe(true);
	}

	if (__STATS_I__ === 15) {
		const readHash = (index) =>
			JSON.parse(
				fs.readFileSync(
					path.join(__dirname, `module-hash-${index}.json`),
					"utf8"
				)
			);
		expect(readHash(0)).not.toBe(readHash(1));
		expect(readHash(2)).not.toBe(readHash(3));
		expect(readHash(4)).not.toBe(readHash(5));
		expect(readHash(7)).not.toBe(readHash(8));
		expect(readHash(10)).not.toBe(readHash(11));
		expect(readHash(12)).not.toBe(readHash(13));
		expect(readHash(14)).not.toBe(readHash(15));
	}
});
