/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

/* cspell:ignore bfnrt */

/* Bytes that grow, and JSON: what the program asks of the system and what it
   is told of that. */

#include "system.h"

#include <stdarg.h>
#include <stdio.h>
#include <stdlib.h>

/* Deeper than any request; a text of the program may be anything. */
#define MOST_DEPTH 64

void *allocate(size_t size) {
	void *found = malloc(size == 0 ? 1 : size);
	if (found == 0) trap("out of memory");
	return found;
}

char *copy_text(const char *text, size_t length) {
	char *copy = allocate(length + 1);
	memcpy(copy, text, length);
	copy[length] = 0;
	return copy;
}

/* Has room for some more bytes, and one after them. */
static void make_room(struct buffer *to, size_t count) {
	if (count >= SIZE_MAX / 4 || to->length >= SIZE_MAX / 4) trap("out of memory");
	size_t needed = to->length + count + 1;
	if (needed <= to->room) return;
	size_t room = to->room * 2 > needed ? to->room * 2 : needed + 64;
	char *larger = realloc(to->bytes, room);
	if (larger == 0) trap("out of memory");
	to->bytes = larger;
	to->room = room;
}

void add_bytes(struct buffer *to, const void *bytes, size_t count) {
	make_room(to, count);
	if (count > 0) memcpy(to->bytes + to->length, bytes, count);
	to->length += count;
	to->bytes[to->length] = 0;
}

void add_text(struct buffer *to, const char *text) {
	add_bytes(to, text, strlen(text));
}

void add_format(struct buffer *to, const char *format, ...) {
	va_list values;
	va_start(values, format);
	int count = vsnprintf(0, 0, format, values);
	va_end(values);
	if (count < 0) return;
	make_room(to, (size_t)count);
	va_start(values, format);
	vsnprintf(to->bytes + to->length, (size_t)count + 1, format, values);
	va_end(values);
	to->length += (size_t)count;
}

void add_quoted(struct buffer *to, const char *text) {
	add_bytes(to, "\"", 1);
	for (const char *at = text; *at != 0; at++) {
		unsigned char unit = (unsigned char)*at;
		if (unit == '"' || unit == '\\') {
			char pair[2] = {'\\', *at};
			add_bytes(to, pair, 2);
		} else if (unit < 32) {
			add_format(to, "\\u%04x", (unsigned)unit);
		} else {
			add_bytes(to, at, 1);
		}
	}
	add_bytes(to, "\"", 1);
}

/* Where a text is being read. */
struct reader {
	const char *at;
	const char *end;
	int depth;
};

static void skip_space(struct reader *from) {
	while (from->at < from->end && (*from->at == ' ' || *from->at == '\t' ||
	                                *from->at == '\n' || *from->at == '\r')) {
		from->at++;
	}
}

/* Passes over a word that must be there. */
static int read_word(struct reader *from, const char *word) {
	size_t length = strlen(word);
	if ((size_t)(from->end - from->at) < length ||
	    memcmp(from->at, word, length) != 0) {
		return 0;
	}
	from->at += length;
	return 1;
}

/* Reads four hexadecimal digits, `-1` for others. */
static int read_unit(struct reader *from) {
	if (from->end - from->at < 4) return -1;
	int unit = 0;
	for (int i = 0; i < 4; i++) {
		char digit = *from->at++;
		int value = digit >= '0' && digit <= '9'   ? digit - '0'
		            : digit >= 'a' && digit <= 'f' ? digit - 'a' + 10
		            : digit >= 'A' && digit <= 'F' ? digit - 'A' + 10
		                                           : -1;
		if (value < 0) return -1;
		unit = unit * 16 + value;
	}
	return unit;
}

static void add_point(struct buffer *to, u32 point) {
	char bytes[4];
	size_t count = 1;
	if (point < 0x80) {
		bytes[0] = (char)point;
	} else if (point < 0x800) {
		bytes[0] = (char)(0xc0 | point >> 6);
		count = 2;
	} else if (point < 0x10000) {
		bytes[0] = (char)(0xe0 | point >> 12);
		count = 3;
	} else {
		bytes[0] = (char)(0xf0 | point >> 18);
		count = 4;
	}
	for (size_t i = 1; i < count; i++) {
		bytes[i] = (char)(0x80 | (point >> (count - 1 - i) * 6 & 63));
	}
	add_bytes(to, bytes, count);
}

/* Reads an escape after its backslash; `0` for one that is none. */
static int read_escape(struct reader *from, struct buffer *to) {
	static const char names[] = "\"\\/bfnrt";
	static const char values[] = "\"\\/\b\f\n\r\t";
	if (from->at == from->end) return 0;
	char name = *from->at++;
	const char *found = name == 0 ? 0 : strchr(names, name);
	if (found != 0) {
		add_bytes(to, &values[found - names], 1);
		return 1;
	}
	if (name != 'u') return 0;
	int unit = read_unit(from);
	/* No name or address has a zero in it. */
	if (unit <= 0) return 0;
	u32 point = (u32)unit;
	if (unit >= 0xd800 && unit < 0xdc00 && from->end - from->at >= 6 &&
	    from->at[0] == '\\' && from->at[1] == 'u') {
		struct reader ahead = {from->at + 2, from->end, 0};
		int low = read_unit(&ahead);
		if (low >= 0xdc00 && low < 0xe000) {
			from->at = ahead.at;
			point = 0x10000 + ((point - 0xd800) << 10) + (u32)(low - 0xdc00);
		}
	}
	add_point(to, point >= 0xd800 && point < 0xe000 ? 0xfffd : point);
	return 1;
}

/* A text from its first quote on, `0` for what is none. */
static char *read_text(struct reader *from) {
	struct buffer text = {0, 0, 0};
	if (!read_word(from, "\"")) return 0;
	add_bytes(&text, "", 0);
	while (from->at < from->end && *from->at != '"') {
		char unit = *from->at++;
		if (unit != '\\' && unit != 0) {
			add_bytes(&text, &unit, 1);
		} else if (unit == 0 || !read_escape(from, &text)) {
			break;
		}
	}
	if (read_word(from, "\"")) return text.bytes;
	free(text.bytes);
	return 0;
}

static struct json *read_value(struct reader *from);

/* Reads what a list or an object holds, past its bracket. */
static int read_items(struct reader *from, struct json *into, char end) {
	struct json **last = &into->first;
	for (;;) {
		skip_space(from);
		if (from->at == from->end) return 0;
		if (*from->at == end && into->first == 0) break;
		char *name = 0;
		if (end == '}') {
			name = read_text(from);
			if (name == 0) return 0;
			skip_space(from);
			if (!read_word(from, ":")) {
				free(name);
				return 0;
			}
		}
		struct json *item = read_value(from);
		if (item == 0) {
			free(name);
			return 0;
		}
		item->name = name;
		*last = item;
		last = &item->next;
		skip_space(from);
		if (read_word(from, ",")) continue;
		if (from->at == from->end || *from->at != end) return 0;
		break;
	}
	from->at++;
	return 1;
}

static struct json *read_value(struct reader *from) {
	skip_space(from);
	if (from->at == from->end || from->depth == MOST_DEPTH) return 0;
	struct json *value = allocate(sizeof *value);
	memset(value, 0, sizeof *value);
	char first = *from->at;
	int is_read = 0;
	from->depth++;
	if (first == '"') {
		value->kind = JSON_TEXT;
		value->text = read_text(from);
		is_read = value->text != 0;
	} else if (first == '[' || first == '{') {
		value->kind = first == '[' ? JSON_LIST : JSON_OBJECT;
		from->at++;
		is_read = read_items(from, value, first == '[' ? ']' : '}');
	} else if (first == 'n') {
		is_read = read_word(from, "null");
	} else if (first == 't') {
		value->kind = JSON_TRUE;
		is_read = read_word(from, "true");
	} else if (first == 'f') {
		value->kind = JSON_FALSE;
		is_read = read_word(from, "false");
	} else {
		/* A copy, as what is read may not end with a zero. */
		char digits[64];
		size_t count = 0;
		while (from->at < from->end && count < sizeof digits - 1 &&
		       *from->at != 0 && strchr("+-.0123456789Ee", *from->at) != 0) {
			digits[count++] = *from->at++;
		}
		digits[count] = 0;
		value->kind = JSON_NUMBER;
		value->number = strtod(digits, 0);
		is_read = count > 0;
	}
	from->depth--;
	if (is_read) return value;
	free_json(value);
	return 0;
}

struct json *read_json(const char *text, size_t length) {
	struct reader from = {text, text + length, 0};
	struct json *value = read_value(&from);
	skip_space(&from);
	if (from.at == from.end) return value;
	free_json(value);
	return 0;
}

void free_json(struct json *value) {
	while (value != 0) {
		struct json *next = value->next;
		free_json(value->first);
		free(value->text);
		free(value->name);
		free(value);
		value = next;
	}
}

const struct json *json_at(const struct json *object, const char *name) {
	if (object == 0 || object->kind != JSON_OBJECT) return 0;
	for (const struct json *item = object->first; item != 0; item = item->next) {
		if (strcmp(item->name, name) == 0) {
			return item->kind == JSON_NULL ? 0 : item;
		}
	}
	return 0;
}

const char *json_text(const struct json *object, const char *name) {
	const struct json *found = json_at(object, name);
	return found == 0 ? 0 : found->text;
}

double json_number(const struct json *object, const char *name,
                   double otherwise) {
	const struct json *found = json_at(object, name);
	return found == 0 || found->kind != JSON_NUMBER ? otherwise : found->number;
}

int json_is(const struct json *object, const char *name) {
	const struct json *found = json_at(object, name);
	return found != 0 && found->kind == JSON_TRUE;
}
