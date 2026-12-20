import svg from "../_images/file.svg";

it("should produce different compilation hashes for encoding false and base64", () => {
	if (__STATS_I__ === 0) {
		expect(svg).toMatch(/^data:image\/svg\+xml,/);
	} else {
		expect(svg).toMatch(/^data:image\/svg\+xml;base64,/);
	}
	expect(__STATS__.children[0].hash).not.toBe(__STATS__.children[1].hash);
});
