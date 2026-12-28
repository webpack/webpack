import written from "./default";

// The default import of a CommonJS module is its exports object itself.
written.cjsWrittenDefault = function () {
	return this === undefined ? "bare" : "receiver";
};
