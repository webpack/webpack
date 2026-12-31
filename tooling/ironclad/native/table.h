/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

/* Calls through the module's tables, which lie in one, each from its start on:
   included after that is declared. */

static inline UNUSED void (*callee(u32 index, u32 start, u32 size, u32 type))(void) {
	if (UNLIKELY(index >= size)) trap("table index is out of bounds");
	const struct entry *found = &table[start + index];
	if (UNLIKELY(found->function == 0 || found->type != type))
		trap("null function or function signature mismatch");
	return found->function;
}
