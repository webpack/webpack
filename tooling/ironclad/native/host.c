/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

/* cspell:ignore xorshift */

/* What a native program needs of its machine: memory, a clock, the output,
   and a way to stop. Linked with the C of `wasm-to-c.js`. */

#include "runtime.h"

#include <signal.h>
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

#ifdef _WIN32
#include <windows.h>
#else
#include <sys/mman.h>
#endif

u32 thrown = 0;
u64 thrown_value = 0;
unsigned char *memory;

/* Twice what 32 bits address, as an offset is added to an address. */
#define RESERVED (((u64)1 << 33) + 65536)

_Noreturn void trap(const char *reason) {
	fflush(stdout);
	fprintf(stderr, "RuntimeError: %s\n", reason);
	abort();
}

static void on_fault(int signal_number) {
	(void)signal_number;
	static const char text[] = "RuntimeError: memory access out of bounds\n";
	fwrite(text, 1, sizeof text - 1, stderr);
	_Exit(134);
}

unsigned char *reserve_memory(void) {
	signal(SIGSEGV, on_fault);
#ifdef _WIN32
	void *start = VirtualAlloc(0, RESERVED, MEM_RESERVE, PAGE_NOACCESS);
	if (start == 0) trap("out of memory");
#else
	signal(SIGBUS, on_fault);
	void *start = mmap(0, RESERVED, PROT_NONE,
	                   MAP_PRIVATE | MAP_ANONYMOUS | MAP_NORESERVE, -1, 0);
	if (start == MAP_FAILED) trap("out of memory");
#endif
	return start;
}

int commit_memory(unsigned char *start, u64 bytes) {
	if (bytes == 0) return 1;
#ifdef _WIN32
	return VirtualAlloc(start, bytes, MEM_COMMIT, PAGE_READWRITE) != 0;
#else
	return mprotect(start, bytes, PROT_READ | PROT_WRITE) == 0;
#endif
}

double host_host_now(void) {
	struct timespec now;
	timespec_get(&now, TIME_UTC);
	return (double)now.tv_sec * 1000.0 + (double)(now.tv_nsec / 1000000);
}

double host_host_random(void) {
	/* xorshift128+, seeded by the clock, as engines do. */
	static u64 state[2];
	if (state[0] == 0) {
		struct timespec now;
		timespec_get(&now, TIME_UTC);
		state[0] = (u64)now.tv_nsec * 0x9e3779b97f4a7c15ull + 1;
		state[1] = (u64)now.tv_sec * 0xbf58476d1ce4e5b9ull + 1;
	}
	u64 first = state[0];
	u64 second = state[1];
	state[0] = second;
	first ^= first << 23;
	first ^= first >> 17 ^ second ^ second >> 26;
	state[1] = first;
	return (double)((first + second) >> 11) * 0x1p-53;
}

/* Writes a string of `strings.js` in memory as UTF-8. */
void write_text(FILE *file, u32 text) {
	u32 length;
	memcpy(&length, memory + text + 4, 4);
	const unsigned char *units = memory + text + 12;
	int is_wide = memory[text + 8] == 2;
	for (u32 i = 0; i < length; i++) {
		u32 unit = units[i];
		if (is_wide) {
			uint16_t wide;
			memcpy(&wide, units + (u64)i * 2, 2);
			unit = wide;
			if (unit >= 0xd800 && unit < 0xdc00 && i + 1 < length) {
				memcpy(&wide, units + (u64)i * 2 + 2, 2);
				if (wide >= 0xdc00 && wide < 0xe000) {
					unit = 0x10000 + ((unit - 0xd800) << 10) + (wide - 0xdc00);
					i++;
				}
			}
			if (unit >= 0xd800 && unit < 0xe000) unit = 0xfffd;
		}
		if (unit < 0x80) {
			putc((int)unit, file);
		} else if (unit < 0x800) {
			putc((int)(0xc0 | unit >> 6), file);
			putc((int)(0x80 | (unit & 63)), file);
		} else if (unit < 0x10000) {
			putc((int)(0xe0 | unit >> 12), file);
			putc((int)(0x80 | (unit >> 6 & 63)), file);
			putc((int)(0x80 | (unit & 63)), file);
		} else {
			putc((int)(0xf0 | unit >> 18), file);
			putc((int)(0x80 | (unit >> 12 & 63)), file);
			putc((int)(0x80 | (unit >> 6 & 63)), file);
			putc((int)(0x80 | (unit & 63)), file);
		}
	}
}
