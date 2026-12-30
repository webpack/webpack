it("should load script with crossorigin attribute anonymous (different origin)", function() {
	var originalValue = __webpack_public_path__;
	__webpack_public_path__ = "https://example.com/";
	const promise = import("./empty?a" /* webpackChunkName: "runtime-default" */);
	__webpack_public_path__ = originalValue;


	var script = document.head._children.pop();
	__non_webpack_require__("./runtime-default.web.js");
	expect(script.src).toBe("https://example.com/runtime-default.web.js");
	expect(script.crossOrigin).toBe("anonymous");

	return promise;
});

it("should use use-credentials when set at runtime", function() {
	__webpack_cross_origin_loading__= "use-credentials";
	__webpack_public_path__ = "https://example.com/";
	const promise = import("./empty?b" /* webpackChunkName: "runtime-use-credentials" */);



	var script = document.head._children.pop();
	__non_webpack_require__("./runtime-use-credentials.web.js");
	expect(script.src).toBe("https://example.com/runtime-use-credentials.web.js");
	expect(script.crossOrigin).toBe("use-credentials");

	return promise;
});

it("should not set crossorigin when set to false at runtime", function() {
	__webpack_cross_origin_loading__ = false;  
	__webpack_public_path__ = "https://example.com/";
	const promise = import("./empty?c" /* webpackChunkName: "runtime-false" */);


	var script = document.head._children.pop();
	__non_webpack_require__("./runtime-false.web.js");
	expect(script.src).toBe("https://example.com/runtime-false.web.js");
	expect(script.crossOrigin).toBe(undefined);

	return promise;
});

it("should not set crossorigin for anonymous on the same origin", function() {
	__webpack_cross_origin_loading__ = "anonymous";  
  __webpack_public_path__ = "https://test.cases/";
	const promise = import("./empty?d" /* webpackChunkName: "runtime-anonymous-same" */);


	var script = document.head._children.pop();
	__non_webpack_require__("./runtime-anonymous-same.web.js");
	expect(script.src).toBe("https://test.cases/runtime-anonymous-same.web.js");
	expect(script.crossOrigin).toBe(undefined);

	return promise;
});

