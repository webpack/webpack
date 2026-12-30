/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

/* The start of a native program of the dynamic mode. */

#include "runtime.h"

#include <stdio.h>
#include <time.h>
#ifdef _WIN32
#include <windows.h>
#endif

/* `false` and `true` as values of the program. */
#define FALSE_VALUE 0x7ff3000000000000ull
#define TRUE_VALUE 0x7ff3000000000001ull

extern int host_argument_count;
extern char **host_arguments;
extern int host_end(int what);

extern void module_start(void);
extern void wasm_startLibrary(void);
extern void wasm_startProgram(void);
extern u64 wasm_runJobs(u64 value);
extern u64 wasm_runTimers(u64 is_due);
extern u32 wasm_textOf(u64 value);
extern u64 wasm_describe(u64 value);
extern void write_text(FILE *file, u32 text);

void host_host_print(u64 value) {
	write_text(stdout, wasm_textOf(value));
	putc('\n', stdout);
}

/* Ends the program when it threw, as Node.js does. */
static int failed(void) {
	if (thrown == 0) return 0;
	thrown = 0;
	fflush(stdout);
	fputs("Uncaught ", stderr);
	u64 text = wasm_describe(thrown_value);
	if (thrown == 0) write_text(stderr, wasm_textOf(text));
	putc('\n', stderr);
	return 1;
}

/* Waits some milliseconds. */
static void wait_for(double milliseconds) {
#ifdef _WIN32
	Sleep((DWORD)milliseconds + 1);
#else
	struct timespec time;
	time.tv_sec = (time_t)(milliseconds / 1000);
	time.tv_nsec =
		(long)((milliseconds - (double)time.tv_sec * 1000.0) * 1000000.0);
	nanosleep(&time, 0);
#endif
}

/* Whether the last `run_timers` had one to wait for. */
static int has_waited;

/* Runs the timers, each when it is due, those due now only when asked to;
   `0` when one of them threw. */
static int run_timers(u64 is_due) {
	has_waited = 0;
	for (;;) {
		u64 bits = wasm_runTimers(is_due);
		double wait;
		if (failed()) return 0;
		memcpy(&wait, &bits, sizeof wait);
		if (wait < 0) return 1;
		has_waited = 1;
		fflush(stdout);
		wait_for(wait);
		is_due = TRUE_VALUE;
	}
}

int main(int count, char **arguments) {
	host_argument_count = count;
	host_arguments = arguments;
	module_start();
	wasm_startLibrary();
	if (failed()) return 1;
	wasm_startProgram();
	if (failed()) return 1;
	wasm_runJobs(0);
	if (failed()) return 1;
	if (!run_timers(FALSE_VALUE)) return 1;
	if (host_end(1)) {
		/* What `beforeExit` starts has the program go on, and tell it again. */
		for (;;) {
			if (!run_timers(TRUE_VALUE)) return 1;
			if (!has_waited) break;
			host_end(1);
		}
		host_end(2);
		if (!run_timers(TRUE_VALUE)) return 1;
	}
	return fflush(stdout) == 0 ? 0 : 1;
}
