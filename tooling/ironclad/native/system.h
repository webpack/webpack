/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

/* What the files here that ask the system share: bytes that grow, JSON, the
   names of errors and signals, and the events the program is told of. */

#ifndef IRONCLAD_SYSTEM_H
#define IRONCLAD_SYSTEM_H

#include "runtime.h"

#include <stddef.h>

/* The numbers of `library/node/system.js`. */
enum {
	READ_FILE,
	READ_DIRECTORY,
	STAT,
	ENVIRONMENT,
	ARGUMENTS,
	WORKING_DIRECTORY,
	PLATFORM,
	IS_TERMINAL,
	RANDOM_BYTES,
	REAL_PATH,
	STAT_LINK,
	READ_LINK,
	CHANGE,
	MAKE_TEMPORARY,
	OPEN,
	READ,
	STAT_DESCRIPTOR,
	ERROR_NAME,
	FACT,
	NEXT_EVENT,
	START_PROCESS,
	CONNECT,
	LISTEN,
	LOOK_UP,
	WATCH,
	OPEN_INPUT,
	CONTROL,
	AWAIT_END
};
enum {
	STANDARD_OUTPUT = 1,
	STANDARD_ERROR,
	WRITE_FILE,
	APPEND_FILE,
	WRITE_DESCRIPTOR,
	RUN_PROCESS,
	WRITE_HANDLE
};

/* `json.c`: bytes that grow. What finds no memory ends the program. */
struct buffer {
	char *bytes;
	size_t length;
	size_t room;
};

extern void *allocate(size_t size);
extern char *copy_text(const char *text, size_t length);
extern void add_bytes(struct buffer *to, const void *bytes, size_t count);
extern void add_text(struct buffer *to, const char *text);
extern void add_format(struct buffer *to, const char *format, ...)
	__attribute__((format(printf, 2, 3)));
/* Adds a text as JSON has it. */
extern void add_quoted(struct buffer *to, const char *text);

/* A value read from JSON; a list and an object hold the first of theirs. */
struct json {
	enum { JSON_NULL, JSON_FALSE, JSON_TRUE, JSON_NUMBER, JSON_TEXT, JSON_LIST, JSON_OBJECT } kind;
	double number;
	char *text;
	char *name;
	struct json *first;
	struct json *next;
};

/* The value, `0` for what is none; `free_json` frees it. */
extern struct json *read_json(const char *text, size_t length);
extern void free_json(struct json *value);
/* What an object has by a name, `0` for nothing or `null`. */
extern const struct json *json_at(const struct json *object, const char *name);
extern const char *json_text(const struct json *object, const char *name);
extern double json_number(const struct json *object, const char *name,
                          double otherwise);
extern int json_is(const struct json *object, const char *name);

/* `constants.c`: names and numbers. */
extern const char *error_name(int number);
extern const char *error_message(int number);
extern int signal_number(const char *name);
extern const char *signal_name(int number);
extern void add_constants(struct buffer *to);

/* `facts.c`: what `os` and `process` ask; the number of an error. */
extern int add_fact(struct buffer *to, const char *what);

/* `events.c`: what goes on by itself. Each answers with the number of an
   error, `0` for none. */
extern int ask_events(struct buffer *to, int what, const char *about,
                      size_t length);
extern int write_handle(const char *id, const void *bytes, size_t length);
extern int run_process(struct buffer *to, const char *request, size_t length,
                       const void *input, size_t count);

/* Has the program told of its end: `beforeExit`, or `exit` with a code. */
extern int events_end(int is_exit, int code);
extern int events_wait(double milliseconds);

#endif
