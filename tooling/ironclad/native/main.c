/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

/* The start of a native program of the dynamic mode. Built with `HAS_EVENTS`
   when it asks the system for something, and with `HAS_CALLS` when it notes
   its calls, for `error.stack`. */

#include "runtime.h"

#include <stdio.h>
#include <stdlib.h>
#include <time.h>
#ifdef _WIN32
#include <windows.h>
#endif

/* `false` and `true` as values of the program. */
#define FALSE_VALUE 0x7ff3000000000000ull
#define TRUE_VALUE 0x7ff3000000000001ull

extern void module_start(void);
extern void wasm_startLibrary(void);
extern void wasm_startProgram(void);
extern u64 wasm_runJobs(u64 value);
extern u64 wasm_runTimers(u64 is_due);
extern u32 wasm_textOf(u64 value);
extern u64 wasm_describe(u64 value);
extern void write_text(FILE *file, u32 text);

#ifdef HAS_EVENTS
extern int host_argument_count;
extern char **host_arguments;
extern int events_end(int is_exit, int code);
extern int events_wait(double milliseconds);
#endif

#ifdef HAS_CALLS
extern u64 stack_of(u64 error);
extern u32 call_depth;
#endif

void host_host_print(u64 value) {
	write_text(stdout, wasm_textOf(value));
	putc('\n', stdout);
	/* Nothing takes it any more, which ends a program of Node.js too. */
	if (ferror(stdout)) exit(1);
}

/* Tells of what the program threw, as Node.js does. */
static int failed(void) {
	if (thrown == 0) return 0;
	thrown = 0;
#ifdef HAS_CALLS
	call_depth = 0;
#endif
	fflush(stdout);
	fputs("Uncaught ", stderr);
	u64 error = thrown_value;
#ifdef HAS_CALLS
	u64 text = stack_of(error);
	if (thrown != 0 || text == 0) {
		thrown = 0;
		text = wasm_describe(error);
	}
#else
	u64 text = wasm_describe(error);
#endif
	if (thrown == 0) write_text(stderr, wasm_textOf(text));
	thrown = 0;
	putc('\n', stderr);
	return 1;
}

/* Waits for a timer, below 0 for none the program goes on for, or for something
   else to happen; `0` when nothing can. */
static int wait_for(double milliseconds) {
#ifdef HAS_EVENTS
	fflush(stdout);
	return events_wait(milliseconds);
#else
	if (milliseconds < 0) return 0;
	fflush(stdout);
#ifdef _WIN32
	Sleep((DWORD)milliseconds + 1);
#else
	struct timespec time;
	time.tv_sec = (time_t)(milliseconds / 1000);
	time.tv_nsec =
		(long)((milliseconds - (double)time.tv_sec * 1000.0) * 1000000.0);
	nanosleep(&time, 0);
#endif
	return 1;
#endif
}

/* Runs the timers, and the program for what happens, until neither goes on;
   `0` when one of them threw. */
static int run_all(u64 is_due) {
	for (;;) {
		u64 bits = wasm_runTimers(is_due);
		double wait;
		if (failed()) return 0;
		memcpy(&wait, &bits, sizeof wait);
		if (!wait_for(wait)) return 1;
		is_due = TRUE_VALUE;
	}
}

/* Runs the program to its end, and gives the code it ends with. */
static int run_program(void) {
	wasm_startLibrary();
	if (failed()) return 1;
	wasm_startProgram();
	if (failed()) return 1;
	wasm_runJobs(0);
	if (failed() || !run_all(FALSE_VALUE)) return 1;
#ifdef HAS_EVENTS
	/* What `beforeExit` starts has the program go on, and tell it again. */
	while (events_end(0, 0)) {
		u64 bits = wasm_runTimers(TRUE_VALUE);
		double wait;
		if (failed()) return 1;
		memcpy(&wait, &bits, sizeof wait);
		if (!wait_for(wait)) break;
		if (!run_all(TRUE_VALUE)) return 1;
	}
#endif
	return 0;
}

int main(int count, char **arguments) {
#ifdef HAS_EVENTS
	host_argument_count = count;
	host_arguments = arguments;
#else
	(void)count;
	(void)arguments;
#endif
	module_start();
	int code = run_program();
#ifdef HAS_EVENTS
	if (events_end(1, code)) {
		wasm_runTimers(TRUE_VALUE);
		if (failed()) code = 7;
	}
#endif
	if (fflush(stdout) != 0 && code == 0) code = 1;
	exit(code);
}
