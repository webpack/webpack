/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

/* The module's memory, included by the C of `wasm-to-c.js`. */

/* The whole range an address and an offset can reach is reserved, so an access
   out of bounds stops the program without a test before each one. */
extern unsigned char *memory;
extern unsigned char *reserve_memory(void);
extern int commit_memory(unsigned char *start, u64 bytes);

extern u32 memory_pages;
/* Whether the last time it was to grow there was no room: what stops next is
   the program itself, for want of it. */
extern int memory_is_full;

static UNUSED void memory_start(void) {
	memory = reserve_memory();
	if (!commit_memory(memory, (u64)MEMORY_MINIMUM << 16)) trap("out of memory");
	memory_pages = MEMORY_MINIMUM;
}

static UNUSED u32 memory_grow(u32 pages) {
	u32 before = memory_pages;
	memory_is_full =
		(u64)before + pages > MEMORY_MAXIMUM ||
		!commit_memory(memory + ((u64)before << 16), (u64)pages << 16);
	if (memory_is_full) return (u32)-1;
	memory_pages += pages;
	return before;
}

#define ACCESS(name, type)                                                     \
	static inline UNUSED type load_##name(u64 at) {                              \
		type value;                                                                \
		memcpy(&value, memory + at, sizeof(type));                                 \
		return value;                                                              \
	}                                                                            \
	static inline UNUSED void store_##name(u64 at, type value) {                 \
		memcpy(memory + at, &value, sizeof(type));                                 \
	}

ACCESS(u8, uint8_t)
ACCESS(u16, uint16_t)
ACCESS(u32, u32)
ACCESS(u64, u64)
ACCESS(f32, float)
ACCESS(f64, double)
ACCESS(v128, v128)

static inline UNUSED v128 load64_zero(u64 at) {
	return v128_of(load_u64(at), 0);
}

static inline UNUSED void memory_copy(u32 to, u32 from, u32 count) {
	u64 size = (u64)memory_pages << 16;
	if (UNLIKELY((u64)to + count > size || (u64)from + count > size))
		trap("memory access out of bounds");
	memmove(memory + to, memory + from, count);
}

static inline UNUSED void memory_init(u32 to, const unsigned char *data,
                                      u64 size, u32 from, u32 count) {
	if (UNLIKELY((u64)to + count > (u64)memory_pages << 16 ||
	             (u64)from + count > size))
		trap("memory access out of bounds");
	memcpy(memory + to, data + from, count);
}

static inline UNUSED void memory_fill(u32 to, u32 value, u32 count) {
	if (UNLIKELY((u64)to + count > (u64)memory_pages << 16))
		trap("memory access out of bounds");
	memset(memory + to, (int)(value & 255), count);
}
