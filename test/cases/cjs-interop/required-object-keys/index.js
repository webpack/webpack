import * as barrel from "./barrel.js";
import { data, server, settings } from "./lib.cjs";
import { settings as namespace, skipped } from "./skipped-barrel.js";

it("should allow missing keys on a required object", () => {
	expect(settings.port).toBe(80);
	expect(settings.host || "localhost").toBe("localhost");
	expect(settings.hasOwnProperty("port")).toBe(true);
	expect(data.server.host).toBeUndefined();
	expect(server.host).toBeUndefined();
	expect(data.list.length).toBe(2);
});

it("should allow missing keys on the default of a re-exported namespace", () => {
	expect(barrel.settings.default.port).toBe(80);
	expect(barrel.settings.default.host).toBeUndefined();
	expect(barrel.data.default.server.host).toBeUndefined();
	expect(barrel.data.default.list.length).toBe(2);
});

it("should see inherited keys with the in operator", () => {
	expect("port" in settings).toBe(true);
	expect("host" in settings).toBe(false);
	expect("toString" in settings).toBe(true);
	expect("toString" in data.server).toBe(true);
	expect("length" in data.list).toBe(true);
	expect("toString" in barrel.settings.default).toBe(true);
	expect("length" in barrel.data.default.list).toBe(true);
});

it("should allow writing to a required object", () => {
	settings.port = 81;
	expect(skipped.port).toBe(81);
	settings.port = 80;
	expect(barrel.settings.default.port).toBe(80);
});

it("should see a key added at runtime with the in operator", () => {
	settings.late = true;
	expect("late" in settings).toBe(true);
	delete settings.late;
	expect("late" in settings).toBe(false);
});

it("should read the same object through a skipped barrel", () => {
	expect(skipped.host).toBeUndefined();
	expect("port" in skipped).toBe(true);
	expect("host" in skipped).toBe(false);
	expect("toString" in skipped).toBe(true);
	expect(namespace.default.port).toBe(80);
	expect("toString" in namespace.default).toBe(true);
});
