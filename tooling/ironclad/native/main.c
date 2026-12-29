/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

/* The start of a native program of the dynamic mode. */

#include "runtime.h"

#include <stdio.h>

extern void module_start(void);
extern void wasm_startLibrary(void);
extern void wasm_startProgram(void);
extern u64 wasm_runJobs(u64 value);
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

int main(void) {
	module_start();
	wasm_startLibrary();
	if (failed()) return 1;
	wasm_startProgram();
	if (failed()) return 1;
	wasm_runJobs(0);
	if (failed()) return 1;
	return fflush(stdout) == 0 ? 0 : 1;
}
