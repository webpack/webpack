/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

/* Calls through the module's table, included once after it is written. */

static inline UNUSED void (*callee(u32 index, u32 type))(void) {
	if (UNLIKELY(index >= TABLE_SIZE)) trap("table index is out of bounds");
	if (UNLIKELY(table[index].function == 0 || table[index].type != type))
		trap("null function or function signature mismatch");
	return table[index].function;
}
