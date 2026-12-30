/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

/* What goes on by itself, a handle each: a stream, a server, a process, a
   lookup or a watcher. `events.c` has the list and waits for them all; the
   files of each kind say what their events are. Not on Windows. */

#ifndef IRONCLAD_EVENTS_H
#define IRONCLAD_EVENTS_H

#include "system.h"

#include <sys/types.h>

enum kind { STREAM, SERVER, PROCESS, LOOKUP, WATCHER };

/* Bytes to be written, and how many already were. */
struct chunk {
	struct chunk *next;
	size_t length;
	size_t written;
	char bytes[];
};

struct handle {
	struct handle *next;
	enum kind kind;
	u32 id;
	/* What is waited for, `-1` for none, and whether it is this one's to close. */
	int file;
	int is_owned;
	/* Whether the program goes on for it. */
	int is_referenced;
	/* It ended, and is freed once the events of now are over. */
	int is_closed;
	/* Of a stream: what each of its sides does. */
	int is_reading;
	int has_input_ended;
	int is_ending;
	int has_output_ended;
	struct chunk *first;
	struct chunk *last;
	/* What a process, a server, a connection being made, a lookup or a watcher
	   has beside. */
	pid_t process;
	char *path;
	struct connection *connection;
	struct lookup *lookup;
	struct watched *watched;
};

extern struct handle *new_handle(enum kind kind, int file);
extern struct handle *find_handle(u32 id);
extern struct handle *next_process(struct handle *after);
extern double milliseconds_now(void);

/* Has the program told of an event: what goes with it is JSON, `0` for none,
   and bytes. */
extern void tell(u32 id, const char *kind, const char *about, const void *bytes,
                 size_t length);
/* Tells of what an error of the system is, worded `call CODE`. */
extern void tell_error(struct handle *handle, const char *kind, int number,
                       const char *call);
/* Starts an error as JSON, whose object the caller ends. */
extern void add_error(struct buffer *to, const char *message, const char *code,
                      int number, const char *call);
/* Gives up a handle: closes its file and tells that it closed. */
extern void close_handle(struct handle *handle);
extern void set_flags(int file, int is_waiting);

/* `processes.c` */
extern int start_process(struct buffer *to, const struct json *request);
extern int signal_file(void);
extern void reap_processes(void);

/* `sockets.c` */
extern int start_connection(struct buffer *to, const struct json *request);
extern int start_server(struct buffer *to, const struct json *request);
extern int start_lookup(struct buffer *to, const struct json *request);
extern int change_socket(struct handle *handle, const struct json *request);
extern void accept_all(struct handle *handle);
extern void finish_lookup(struct handle *handle);
/* Goes on with a connection being made; `is_late` when it took too long. */
extern void go_on_connecting(struct handle *handle, int is_late);
/* When a connection being made is late, `0` for never. */
extern double connection_deadline(const struct handle *handle);
extern void free_connection(struct connection *connection);

/* `watchers.c` */
extern int start_watcher(struct buffer *to, const struct json *request);
extern void read_changes(struct handle *handle);
extern void free_watched(struct watched *watched);

#endif
