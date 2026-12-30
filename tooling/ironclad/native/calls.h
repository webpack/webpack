/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

/* The calls that have not returned, which only a program that asks for them
   notes, and where each stands in the source: written by `wasm-to-c.js` from
   the section of `sites.js`, read by `calls.c`. */

#ifndef IRONCLAD_CALLS_H
#define IRONCLAD_CALLS_H

#include "runtime.h"

/* A text in UTF-8, and its bytes. */
struct source_name {
	const char *text;
	u32 length;
};

/* Its place in the table, then the places of its file, its name and its class
   among the names, and its flags. */
struct source_function {
	u32 place;
	u32 file;
	u32 name;
	u32 home;
	u32 flags;
};

/* The function a call is in, its line and its column, how it calls, what and
   by which name, and the call the code around was put in place of. */
struct source_site {
	u32 function;
	u32 line;
	u32 column;
	u32 kind;
	u32 on;
	u32 method;
	s32 parent;
};

/* Where the sites a function stops at start, and how many they are. */
struct source_stops {
	u32 place;
	u32 start;
	u32 count;
};

struct source_map {
	u32 is_known;
	u32 program_start;
	u32 records_calls;
	u32 is_asked;
	u32 stop_count;
	const struct source_name *names;
	const struct source_function *functions;
	const struct source_site *sites;
	const struct source_stops *stops;
	const s32 *stop_sites;
};

extern const struct source_map source_map;

/* More than the program's own stack has room for. */
#define MOST_CALLS 262144

/* Each call: its site, one up; `0` for one of the program that nothing tells
   of; below, `-1` for an interpreted one, and `-2` less the place in the table
   of a function of the library. */
extern s32 calls[MOST_CALLS];
extern u32 call_depth;
extern void calls_start(void);

/* Notes a call until its function returns: what catches an error puts the
   number back, for those it left. */
static inline UNUSED u32 enter_call(s32 call) {
	u32 depth = call_depth;
	if (UNLIKELY(depth >= MOST_CALLS)) trap("the native stack is full");
	calls[depth] = call;
	call_depth = depth + 1;
	return depth;
}

#endif
