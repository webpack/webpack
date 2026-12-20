"use strict";

module.exports = Array.from(
	{ length: 4 },
	() => /conflicting star exports for the name 'own'/
);
