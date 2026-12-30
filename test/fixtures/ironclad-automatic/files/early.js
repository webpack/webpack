"use strict";

exports.early = (run) => {
	try {
		return run(3);
	} catch (err) {
		return err.name;
	}
};
