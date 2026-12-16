define("conditional-require-folding-local", [], function () {
	return 42;
});

let calls = 0;
const bump = () => {
	calls++;
	return true;
};

const value = require(
	((bump() || true) ? "conditional-require-folding-local" : "missing") + ""
);
let asi = 0
require(((bump() || true) ? "conditional-require-folding-local" : "missing") + "")
const trailingComma = require(
	((bump() || true) ? "conditional-require-folding-local" : "missing") + "",
);
const grouped = require(
	(((bump() || true) ? "conditional-require-folding-local" : "missing") + "")
);
const groupedTrailingComma = require(
	(((bump() || true) ? "conditional-require-folding-local" : "missing") + ""),
);
const groupedCallee = (require)(
	((bump() || true) ? "conditional-require-folding-local" : "missing") + ""
);

module.exports = {
	value,
	asi,
	trailingComma,
	grouped,
	groupedTrailingComma,
	groupedCallee,
	calls
};
