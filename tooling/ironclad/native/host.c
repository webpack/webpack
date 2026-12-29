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

/* What the clocks here show at a time in milliseconds; `0` when unknown. */
static int local_at(double time, struct tm *local, time_t *seconds) {
	*seconds = (time_t)floor(time / 1000.0);
#ifdef _WIN32
	return localtime_s(local, seconds) == 0;
#else
	return localtime_r(seconds, local) != 0;
#endif
}

/* How many minutes local time is ahead of UTC then. */
double host_host_zoneOffset(double time) {
	struct tm local;
	time_t seconds;
	if (!(time - time == 0) || !local_at(time, &local, &seconds)) return 0;
	/* Days since 1970 of a year starting in March, whose last day is a leap one. */
	long long year = (long long)local.tm_year + 1900 - (local.tm_mon < 2);
	long long era = (year >= 0 ? year : year - 399) / 400;
	long long of_era = year - era * 400;
	long long of_year =
		(153 * ((local.tm_mon + 10) % 12) + 2) / 5 + local.tm_mday - 1;
	long long days = era * 146097 + of_era * 365 + of_era / 4 - of_era / 100 +
	                 of_year - 719468;
	long long shown = days * 86400 + local.tm_hour * 3600LL +
	                  local.tm_min * 60LL + local.tm_sec;
	return (double)(shown - (long long)seconds) / 60.0;
}

/* A unit of what the local zone is called then, `0` past the last one. */
double host_host_zoneUnit(double time, double index) {
	struct tm local;
	time_t seconds;
	char name[64];
	if (!(time - time == 0) || !local_at(time, &local, &seconds)) return 0;
	size_t length = strftime(name, sizeof name, "%Z", &local);
	return index < (double)length ? (double)(unsigned char)name[(size_t)index]
	                              : 0;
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
