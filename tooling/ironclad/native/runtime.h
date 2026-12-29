/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

/* cspell:ignore andnot clzll ctzll popcnt popcountll pmovmskb rotr shru */

/* What the C of `wasm-to-c.js` is written with: WebAssembly's operations
   where C leaves something undefined. */

#ifndef IRONCLAD_RUNTIME_H
#define IRONCLAD_RUNTIME_H

#include <math.h>
#include <stdint.h>
#include <string.h>

typedef uint32_t u32;
typedef int32_t s32;
typedef uint64_t u64;
typedef int64_t s64;
typedef struct {
	uint8_t bytes[16];
} v128;

#define UNLIKELY(test) __builtin_expect(!!(test), 0)
#define UNUSED __attribute__((unused))

/* Which tag was thrown, one up, and with what; `0` while nothing is. */
extern u32 thrown;
extern u64 thrown_value;

/* Ends the program: what WebAssembly's traps do. */
_Noreturn void trap(const char *reason);

static inline double f64_of(u64 bits) {
	double value;
	memcpy(&value, &bits, 8);
	return value;
}

static inline u64 u64_of(double value) {
	u64 bits;
	memcpy(&bits, &value, 8);
	return bits;
}

static inline float f32_of(u32 bits) {
	float value;
	memcpy(&value, &bits, 4);
	return value;
}

static inline u32 u32_of(float value) {
	u32 bits;
	memcpy(&bits, &value, 4);
	return bits;
}

static inline u32 clz32(u32 value) {
	return value == 0 ? 32 : (u32)__builtin_clz(value);
}

static inline u32 ctz32(u32 value) {
	return value == 0 ? 32 : (u32)__builtin_ctz(value);
}

static inline u32 popcnt32(u32 value) {
	return (u32)__builtin_popcount(value);
}

static inline u64 clz64(u64 value) {
	return value == 0 ? 64 : (u64)__builtin_clzll(value);
}

static inline u64 ctz64(u64 value) {
	return value == 0 ? 64 : (u64)__builtin_ctzll(value);
}

static inline u64 popcnt64(u64 value) {
	return (u64)__builtin_popcountll(value);
}

static inline u32 rotl32(u32 value, u32 by) {
	return (value << (by & 31)) | (value >> (-by & 31));
}

static inline u32 rotr32(u32 value, u32 by) {
	return (value >> (by & 31)) | (value << (-by & 31));
}

static inline u64 rotl64(u64 value, u64 by) {
	return (value << (by & 63)) | (value >> (-by & 63));
}

static inline u64 rotr64(u64 value, u64 by) {
	return (value >> (by & 63)) | (value << (-by & 63));
}

#define DIVISIONS(bits, unsigned_type, signed_type, minimum)                   \
	static inline unsigned_type div_s##bits(unsigned_type a, unsigned_type b) {  \
		if (UNLIKELY(b == 0)) trap("integer divide by zero");                      \
		if (UNLIKELY(a == minimum && b == (unsigned_type)-1))                      \
			trap("integer overflow");                                                \
		return (unsigned_type)((signed_type)a / (signed_type)b);                   \
	}                                                                            \
	static inline unsigned_type div_u##bits(unsigned_type a, unsigned_type b) {  \
		if (UNLIKELY(b == 0)) trap("integer divide by zero");                      \
		return a / b;                                                              \
	}                                                                            \
	static inline unsigned_type rem_s##bits(unsigned_type a, unsigned_type b) {  \
		if (UNLIKELY(b == 0)) trap("integer divide by zero");                      \
		if (b == (unsigned_type)-1) return 0;                                      \
		return (unsigned_type)((signed_type)a % (signed_type)b);                   \
	}                                                                            \
	static inline unsigned_type rem_u##bits(unsigned_type a, unsigned_type b) {  \
		if (UNLIKELY(b == 0)) trap("integer divide by zero");                      \
		return a % b;                                                              \
	}

DIVISIONS(32, u32, s32, 0x80000000u)
DIVISIONS(64, u64, s64, 0x8000000000000000ull)

static inline double min_f64(double a, double b) {
	if (a != a || b != b) return NAN;
	if (a == b) return signbit(a) ? a : b;
	return a < b ? a : b;
}

static inline double max_f64(double a, double b) {
	if (a != a || b != b) return NAN;
	if (a == b) return signbit(a) ? b : a;
	return a > b ? a : b;
}

static inline u32 sat_s32(double value) {
	if (value != value) return 0;
	if (value <= -2147483649.0) return 0x80000000u;
	if (value >= 2147483648.0) return 0x7fffffffu;
	return (u32)(s32)value;
}

static inline u32 sat_u32(double value) {
	if (!(value > -1.0)) return 0;
	if (value >= 4294967296.0) return 0xffffffffu;
	return (u32)value;
}

static inline u64 sat_s64(double value) {
	if (value != value) return 0;
	if (value < -9223372036854775808.0) return 0x8000000000000000ull;
	if (value >= 9223372036854775808.0) return 0x7fffffffffffffffull;
	return (u64)(s64)value;
}

static inline u64 sat_u64(double value) {
	if (!(value > -1.0)) return 0;
	if (value >= 18446744073709551616.0) return 0xffffffffffffffffull;
	return (u64)value;
}

static inline u32 trunc_s32(double value) {
	if (!(value > -2147483649.0 && value < 2147483648.0))
		trap("float unrepresentable in integer range");
	return (u32)(s32)value;
}

static inline u32 trunc_u32(double value) {
	if (!(value > -1.0 && value < 4294967296.0))
		trap("float unrepresentable in integer range");
	return (u32)value;
}

static inline u64 trunc_s64(double value) {
	if (!(value >= -9223372036854775808.0 && value < 9223372036854775808.0))
		trap("float unrepresentable in integer range");
	return (u64)(s64)value;
}

static inline u64 trunc_u64(double value) {
	if (!(value > -1.0 && value < 18446744073709551616.0))
		trap("float unrepresentable in integer range");
	return (u64)value;
}

static inline v128 v128_of(u64 low, u64 high) {
	v128 result;
	memcpy(result.bytes, &low, 8);
	memcpy(result.bytes + 8, &high, 8);
	return result;
}

/* A loop over a vector's lanes, which the C compiler turns into one instruction. */
#define LANES(name, type, count, expression)                                   \
	static inline v128 name(v128 a, v128 b) {                                    \
		type x[count], y[count];                                                   \
		memcpy(x, a.bytes, 16);                                                    \
		memcpy(y, b.bytes, 16);                                                    \
		for (int i = 0; i < count; i++) x[i] = (type)(expression);                 \
		memcpy(a.bytes, x, 16);                                                    \
		return a;                                                                  \
	}

LANES(eq8, uint8_t, 16, x[i] == y[i] ? 255 : 0)
LANES(ne8, uint8_t, 16, x[i] != y[i] ? 255 : 0)
LANES(ltu8, uint8_t, 16, x[i] < y[i] ? 255 : 0)
LANES(gtu8, uint8_t, 16, x[i] > y[i] ? 255 : 0)
LANES(leu8, uint8_t, 16, x[i] <= y[i] ? 255 : 0)
LANES(geu8, uint8_t, 16, x[i] >= y[i] ? 255 : 0)
LANES(add8, uint8_t, 16, x[i] + y[i])
LANES(sub8, uint8_t, 16, x[i] - y[i])
LANES(eq16, uint16_t, 8, x[i] == y[i] ? 65535 : 0)
LANES(ne16, uint16_t, 8, x[i] != y[i] ? 65535 : 0)
LANES(and128, u64, 2, x[i] & y[i])
LANES(andnot128, u64, 2, x[i] & ~y[i])
LANES(or128, u64, 2, x[i] | y[i])
LANES(xor128, u64, 2, x[i] ^ y[i])

static inline v128 not128(v128 a) {
	return xor128(a, v128_of(~0ull, ~0ull));
}

static inline v128 splat8(u32 value) {
	v128 result;
	memset(result.bytes, (int)(value & 255), 16);
	return result;
}

static inline v128 splat16(u32 value) {
	u64 lanes = (value & 65535) * 0x0001000100010001ull;
	return v128_of(lanes, lanes);
}

static inline v128 splat32(u32 value) {
	u64 lanes = value * 0x0000000100000001ull;
	return v128_of(lanes, lanes);
}

static inline v128 swizzle8(v128 a, v128 b) {
	v128 result;
	for (int i = 0; i < 16; i++)
		result.bytes[i] = b.bytes[i] < 16 ? a.bytes[b.bytes[i]] : 0;
	return result;
}

static inline v128 shru8(v128 a, u32 by) {
	for (int i = 0; i < 16; i++) a.bytes[i] >>= by & 7;
	return a;
}

static inline u32 any128(v128 a) {
	u64 halves[2];
	memcpy(halves, a.bytes, 16);
	return (halves[0] | halves[1]) != 0;
}

static inline u32 all8(v128 a) {
	for (int i = 0; i < 16; i++)
		if (a.bytes[i] == 0) return 0;
	return 1;
}

static inline u32 all16(v128 a) {
	for (int i = 0; i < 16; i += 2)
		if (a.bytes[i] == 0 && a.bytes[i + 1] == 0) return 0;
	return 1;
}

static inline u32 bitmask8(v128 a) {
#if defined(__SSE2__)
	typedef char vector __attribute__((vector_size(16)));
	vector lanes;
	memcpy(&lanes, a.bytes, 16);
	return (u32)__builtin_ia32_pmovmskb128(lanes);
#else
	/* Each byte's top bit, moved together by a multiplication. */
	u64 halves[2];
	memcpy(halves, a.bytes, 16);
	u32 low = (u32)(((halves[0] >> 7 & 0x0101010101010101ull) *
	                 0x0102040810204080ull) >> 56);
	u32 high = (u32)(((halves[1] >> 7 & 0x0101010101010101ull) *
	                  0x0102040810204080ull) >> 56);
	return low | high << 8;
#endif
}

static inline u32 bitmask16(v128 a) {
	u32 mask = 0;
	for (int i = 0; i < 8; i++) mask |= (u32)(a.bytes[i * 2 + 1] >> 7) << i;
	return mask;
}

struct entry {
	void (*function)(void);
	u32 type;
};

#endif
