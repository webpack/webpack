/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

/* What `library/stacks.js` asks of the calls that have not returned, as
   `traces.js` answers it on Node.js, and where a trap stands in the source.
   Linked only with a program that asks for them. */

#include "calls.h"

#include <stdio.h>
#include <stdlib.h>

/* What an item of a stack is, in its last three bits. */
enum { OF_PROGRAM, OF_LIBRARY, OF_INTERPRETED };
/* What is asked of an item, and of the program as item `-1`. */
enum { PLACE, LINE, COLUMN, FLAGS, KIND };
enum { PROGRAM_START, RECORDS_CALLS, IS_ASKED };
enum { FILE_NAME, NAME, HOME, ON, METHOD };

#define EMPTY_TEXT 0x7ff4000000000001ull
#define MOST_SHOWN 10
#define STRING_TAG 0x7ff6
#define OBJECT_TAG 0x7ff7
#define CLASS_ERROR 3

extern unsigned char *memory;
extern void (*on_trap)(void);
extern u32 wasm_ironclad_stringNew(u32 length, u32 width);
extern u64 wasm_fromText(u32 text);
extern u64 wasm_toKey(u64 name);
extern u64 wasm_get(u64 object, u64 key);
extern u32 wasm_classOf(u64 object);
extern u32 wasm_protect(u64 value);
extern void wasm_unprotect(u32 before);
extern u64 stack_of(u64 error);

s32 calls[MOST_CALLS];
u32 call_depth;

static double *items;
static u32 item_count;
static u32 item_room;

/* Adds an item, until as many as are wanted are there. */
static int add_item(double item, u32 most) {
	if (item_count == most) return 0;
	if (item_count == item_room) {
		u32 room = item_room * 2 + 64;
		double *larger = realloc(items, room * sizeof *items);
		if (larger == 0) return 0;
		items = larger;
		item_room = room;
	}
	items[item_count++] = item;
	return 1;
}

/* Lists the calls, the last one first; `-1` when nothing tells of any. */
double host_host_trace(double count) {
	item_count = 0;
	if (!source_map.is_known) return -1;
	u32 most = sat_u32(count);
	for (u32 i = call_depth; i > 0 && item_count < most; i--) {
		s32 call = calls[i - 1];
		if (call == -1) {
			add_item(OF_INTERPRETED, most);
		} else if (call < -1) {
			add_item((double)(-2 - call) * 8 + OF_LIBRARY, most);
		} else {
			for (s32 site = call - 1; site != -1;
			     site = source_map.sites[site].parent) {
				add_item((double)site * 8 + OF_PROGRAM, most);
			}
		}
	}
	return item_count;
}

double host_host_traceAt(double index) {
	return index >= 0 && index < item_count ? items[(u32)index] : 0;
}

/* The item of what a function that waits stopped at, `-1` when not known. */
double host_host_traceStop(double place, double stop) {
	for (u32 i = 0; i < source_map.stop_count; i++) {
		const struct source_stops *stops = &source_map.stops[i];
		if (stops->place != place) continue;
		if (!(stop >= 0 && stop < stops->count)) return -1;
		s32 site = source_map.stop_sites[stops->start + (u32)stop];
		return site == -1 ? -1 : (double)site * 8 + OF_PROGRAM;
	}
	return -1;
}

double host_host_traceNumber(double item, double what) {
	if (item == -1) {
		return what == PROGRAM_START   ? source_map.program_start
		       : what == RECORDS_CALLS ? source_map.records_calls
		                               : source_map.is_asked;
	}
	u32 number = (u32)item;
	if (number % 8 == OF_LIBRARY) return number / 8;
	const struct source_site *site = &source_map.sites[number / 8];
	const struct source_function *owner = &source_map.functions[site->function];
	return what == PLACE    ? owner->place
	       : what == LINE   ? site->line
	       : what == COLUMN ? site->column
	       : what == FLAGS  ? owner->flags
	                        : site->kind;
}

/* Reads a code point of UTF-8 that is known to be well-formed. */
static u32 read_point(const unsigned char **at) {
	const unsigned char *bytes = *at;
	u32 first = bytes[0];
	u32 count = first < 0x80 ? 1 : first < 0xe0 ? 2 : first < 0xf0 ? 3 : 4;
	*at += count;
	if (count == 1) return first;
	u32 point = first & (0x7fu >> count);
	for (u32 i = 1; i < count; i++) point = point << 6 | (bytes[i] & 63);
	return point;
}

/* A name as a string of the program. */
static u64 value_of(const struct source_name *name) {
	const unsigned char *start = (const unsigned char *)name->text;
	const unsigned char *end = start + name->length;
	u32 units = 0;
	int is_wide = 0;
	for (const unsigned char *at = start; at < end;) {
		u32 point = read_point(&at);
		units += point > 0xffff ? 2 : 1;
		if (point > 255) is_wide = 1;
	}
	u32 text = wasm_ironclad_stringNew(units, is_wide ? 2 : 1);
	unsigned char *to = memory + text + 12;
	for (const unsigned char *at = start; at < end;) {
		u32 point = read_point(&at);
		if (!is_wide) {
			*to++ = (unsigned char)point;
			continue;
		}
		uint16_t pair[2] = {(uint16_t)point, 0};
		if (point > 0xffff) {
			pair[0] = (uint16_t)(0xd800 + ((point - 0x10000) >> 10));
			pair[1] = (uint16_t)(0xdc00 + ((point - 0x10000) & 1023));
		}
		size_t size = point > 0xffff ? 4 : 2;
		memcpy(to, pair, size);
		to += size;
	}
	return wasm_fromText(text);
}

u64 host_host_traceText(double item, double what) {
	if (!source_map.is_known) return EMPTY_TEXT;
	const struct source_site *site = &source_map.sites[(u32)item / 8];
	const struct source_function *owner = &source_map.functions[site->function];
	return value_of(&source_map.names[what == FILE_NAME ? owner->file
	                                  : what == NAME    ? owner->name
	                                  : what == HOME    ? owner->home
	                                  : what == ON      ? site->on
	                                                    : site->method]);
}

/* The `stack` of an error the program did not catch, `0` for what is no error or
   has another one: `main.c` writes it. */
u64 stack_of(u64 error) {
	static const struct source_name name = {"stack", 5};
	if (error >> 48 != OBJECT_TAG || wasm_classOf(error) != CLASS_ERROR) return 0;
	u32 before = wasm_protect(error);
	u64 key = wasm_toKey(value_of(&name));
	u64 stack = thrown == 0 ? wasm_get(error, key) : 0;
	wasm_unprotect(before);
	return thrown == 0 && stack >> 48 == STRING_TAG ? stack : 0;
}

/* Writes where the program was, for a trap. */
static void show_calls(void) {
	u32 shown = 0;
	for (u32 i = call_depth; i > 0 && shown < MOST_SHOWN; i--) {
		for (s32 at = calls[i - 1] - 1; at >= 0; at = source_map.sites[at].parent) {
			const struct source_site *site = &source_map.sites[at];
			const struct source_function *owner =
				&source_map.functions[site->function];
			const char *name = source_map.names[owner->name].text;
			if (site->line == 0) continue;
			fprintf(stderr, "    at %s (%s:%u:%u)\n",
			        *name == 0 ? "<anonymous>" : name,
			        source_map.names[owner->file].text, site->line, site->column);
			if (++shown == MOST_SHOWN) break;
		}
	}
}

void calls_start(void) {
	on_trap = show_calls;
}
