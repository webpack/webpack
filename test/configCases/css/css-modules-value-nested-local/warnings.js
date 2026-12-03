"use strict";

module.exports = [
	/'@value' expands to more than 65536 characters, the local values it names are left as written: @value a12: a11 a11/,
	/'@value' expands to more than 65536 characters, the local values it names are left as written: @value trailing: a11 a10 a9 a8 a3 a2 a1 0123456789abcdefghij/,
	/'@value's of this module expand to more than 262144 characters in total, the local values this one names are left as written: @value m4: a11 a10/
];
