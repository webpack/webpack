import { app as appPlain } from "virtual:app";
import { app as appWithQuery } from "virtual:app?foo=1";
import { app as appWithFragment } from "virtual:app#frag";
import { app as appWithBoth } from "virtual:app?foo=2#bar";
import normalText from "virtual:data";
import rawText from "virtual:data?raw";
import fragText from "virtual:fragTarget#special";
import loaderInfo from "virtual:loaderTarget?k=v#h";
import { value as versionedValue } from "virtual:versioned?v=1#s";

it("should resolve virtual modules with query and fragment", () => {
	expect(appPlain).toBe("plain");
	expect(appWithQuery).toBe("?foo=1");
	expect(appWithFragment).toBe("#frag");
	expect(appWithBoth).toBe("?foo=2#bar");
	expect(versionedValue).toBe("?v=1#s");
});

it("should match resourceQuery and resourceFragment rules on virtual modules", () => {
	expect(normalText).toBe("from-js");
	expect(rawText).toBe("raw-asset-content");
	expect(fragText).toBe("fragment-asset-content");
});

it("should expose resourceQuery and resourceFragment on loader context", () => {
	expect(loaderInfo).toEqual({
		resourcePath: "virtual:loaderTarget",
		resourceQuery: "?k=v",
		resourceFragment: "#h"
	});
});
