(function () {
	"use strict";
	// A key written through a local holding `Object.prototype` is read back
	// from a plain object.
	const objectProto = Object.prototype;
	objectProto.minifyNote = "inherited";
	const note = {}.minifyNote;
	delete objectProto.minifyNote;
	console.log(note);
})();
