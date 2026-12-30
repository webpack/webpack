/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

/* cspell:ignore revents nfds ISIG IEXTEN ECHO ICANON BRKINT ICRNL INPCK ISTRIP IXON VMIN VTIME tcgetattr tcsetattr TCSADRAIN ONLCR */

/* The one loop of a native program: it waits, with `poll`, for the next timer
   and for what the handles tell, which the program takes one event at a time. */

#ifndef _GNU_SOURCE
#define _GNU_SOURCE
#endif

#include "system.h"

#include <errno.h>
#include <stdio.h>
#include <stdlib.h>

/* An event, as `library/node/handles.js` reads it: a line, then bytes. */
struct event {
	struct event *next;
	size_t length;
	char bytes[];
};

static struct event *first_event;
static struct event *last_event;
static u32 handle_count;
/* What tells of the program's end, `0` while nothing waits for that. */
static u32 end_id;

#ifdef _WIN32
static
#endif
void tell(u32 id, const char *kind, const char *about, const void *bytes,
          size_t length) {
	struct buffer line = {0, 0, 0};
	add_format(&line, "[\"%u\",\"%s\",", id, kind);
	add_text(&line, about == 0 ? "null" : about);
	add_text(&line, "]\n");
	struct event *event = allocate(sizeof *event + line.length + length);
	event->next = 0;
	event->length = line.length + length;
	memcpy(event->bytes, line.bytes, line.length);
	if (length > 0) memcpy(event->bytes + line.length, bytes, length);
	free(line.bytes);
	if (last_event == 0) first_event = event;
	else last_event->next = event;
	last_event = event;
}

static void take_event(struct buffer *to) {
	struct event *event = first_event;
	if (event == 0) return;
	add_bytes(to, event->bytes, event->length);
	first_event = event->next;
	if (first_event == 0) last_event = 0;
	free(event);
}

int events_end(int is_exit, int code) {
	char text[16];
	if (end_id == 0) return 0;
	snprintf(text, sizeof text, "%d", code);
	tell(end_id, is_exit ? "exit" : "beforeExit", text, 0, 0);
	return 1;
}

static int await_end(struct buffer *to) {
	end_id = ++handle_count;
	add_format(to, "\"%u\"", end_id);
	return 0;
}

#ifdef _WIN32

#include <windows.h>

int ask_events(struct buffer *to, int what, const char *about, size_t length) {
	(void)about;
	(void)length;
	if (what == AWAIT_END) return await_end(to);
	if (what != NEXT_EVENT) return ENOSYS;
	take_event(to);
	return 0;
}

int write_handle(const char *id, const void *bytes, size_t length) {
	(void)id;
	(void)bytes;
	(void)length;
	return ENOSYS;
}

int run_process(struct buffer *to, const char *request, size_t length,
                const void *input, size_t count) {
	(void)to;
	(void)request;
	(void)length;
	(void)input;
	(void)count;
	return ENOSYS;
}

/* Waits for the next event or for a timer, `-1` for none and below that `-2`
   less the milliseconds for one the program does not go on for; `0` when
   nothing can come. */
int events_wait(double milliseconds) {
	if (first_event != 0) return 1;
	if (milliseconds < 0) return 0;
	Sleep((DWORD)milliseconds + 1);
	return 1;
}

#else

#include "events.h"

#include <fcntl.h>
#include <math.h>
#include <poll.h>
#include <signal.h>
#include <sys/socket.h>
#include <termios.h>
#include <time.h>
#include <unistd.h>

#define READ_AT_ONCE 65536

static struct handle *handles;

double milliseconds_now(void) {
	struct timespec now;
	clock_gettime(CLOCK_MONOTONIC, &now);
	return (double)now.tv_sec * 1000.0 + (double)now.tv_nsec / 1e6;
}

/* Has a file closed in what the program runs, and never make it wait. */
void set_flags(int file, int is_waiting) {
	fcntl(file, F_SETFD, FD_CLOEXEC);
	int flags = fcntl(file, F_GETFL);
	if (flags < 0) return;
	fcntl(file, F_SETFL, is_waiting ? flags & ~O_NONBLOCK : flags | O_NONBLOCK);
}

struct handle *new_handle(enum kind kind, int file) {
	struct handle *handle = allocate(sizeof *handle);
	/* A write to what the other side closed is an error, and no more. */
	if (handles == 0) signal(SIGPIPE, SIG_IGN);
	memset(handle, 0, sizeof *handle);
	handle->kind = kind;
	handle->file = file;
	handle->is_owned = 1;
	handle->is_referenced = 1;
	handle->id = ++handle_count;
	handle->next = handles;
	handles = handle;
	return handle;
}

struct handle *find_handle(u32 id) {
	for (struct handle *handle = handles; handle != 0; handle = handle->next) {
		if (handle->id == id) return handle->is_closed ? 0 : handle;
	}
	return 0;
}

/* The first process after another handle, or of all, that still runs. */
struct handle *next_process(struct handle *after) {
	struct handle *handle = after == 0 ? handles : after->next;
	while (handle != 0 && (handle->kind != PROCESS || handle->is_closed)) {
		handle = handle->next;
	}
	return handle;
}

void add_error(struct buffer *to, const char *message, const char *code,
               int number, const char *call) {
	add_text(to, "{\"message\":");
	add_quoted(to, message);
	add_text(to, ",\"code\":");
	add_quoted(to, code);
	add_format(to, ",\"errno\":%d,\"syscall\":", -number);
	add_quoted(to, call);
}

void tell_error(struct handle *handle, const char *kind, int number,
                const char *call) {
	struct buffer message = {0, 0, 0};
	struct buffer error = {0, 0, 0};
	const char *name = error_name(number);
	add_format(&message, "%s %s", call, name);
	add_error(&error, message.bytes, name, number, call);
	add_text(&error, "}");
	tell(handle->id, kind, error.bytes, 0, 0);
	free(message.bytes);
	free(error.bytes);
}

void close_handle(struct handle *handle) {
	if (handle->is_closed) return;
	handle->is_closed = 1;
	if (handle->file >= 0 && handle->is_owned) close(handle->file);
	handle->file = -1;
	if (handle->kind == SERVER && handle->path != 0) unlink(handle->path);
	tell(handle->id, "close", 0, 0, 0);
}

static void free_handles(void) {
	struct handle **at = &handles;
	while (*at != 0) {
		struct handle *handle = *at;
		if (!handle->is_closed) {
			at = &handle->next;
			continue;
		}
		*at = handle->next;
		while (handle->first != 0) {
			struct chunk *chunk = handle->first;
			handle->first = chunk->next;
			free(chunk);
		}
		free(handle->path);
		free_connection(handle->connection);
		free_watched(handle->watched);
		free(handle);
	}
}

/* Closes a stream both of whose sides ended. */
static void settle_stream(struct handle *stream) {
	if (stream->has_input_ended && stream->has_output_ended) {
		close_handle(stream);
	}
}

static void fail_stream(struct handle *stream, int number, const char *call) {
	if (stream->first != 0) tell_error(stream, "written", number, call);
	tell_error(stream, "error", number, call);
	close_handle(stream);
}

/* Writes what the stream takes at once, then ends it when that is asked. */
static void write_stream(struct handle *stream) {
	while (stream->first != 0) {
		struct chunk *chunk = stream->first;
		ssize_t count = 0;
		if (chunk->length > chunk->written) {
			count = write(stream->file, chunk->bytes + chunk->written,
			              chunk->length - chunk->written);
		}
		if (count < 0) {
			if (errno == EINTR) continue;
			if (errno == EAGAIN || errno == EWOULDBLOCK) return;
			fail_stream(stream, errno, "write");
			return;
		}
		chunk->written += (size_t)count;
		if (chunk->written < chunk->length) continue;
		stream->first = chunk->next;
		if (stream->first == 0) stream->last = 0;
		free(chunk);
		tell(stream->id, "written", 0, 0, 0);
	}
	if (!stream->is_ending || stream->has_output_ended) return;
	shutdown(stream->file, SHUT_WR);
	stream->has_output_ended = 1;
	tell(stream->id, "ended", 0, 0, 0);
	settle_stream(stream);
}

static void read_stream(struct handle *stream) {
	static char bytes[READ_AT_ONCE];
	ssize_t count = read(stream->file, bytes, sizeof bytes);
	if (count > 0) {
		tell(stream->id, "data", 0, bytes, (size_t)count);
	} else if (count == 0) {
		stream->has_input_ended = 1;
		tell(stream->id, "end", 0, 0, 0);
		settle_stream(stream);
	} else if (errno != EINTR && errno != EAGAIN && errno != EWOULDBLOCK) {
		fail_stream(stream, errno, "read");
	}
}

int write_handle(const char *id, const void *bytes, size_t length) {
	struct handle *stream = find_handle((u32)strtoul(id, 0, 10));
	if (stream == 0 || stream->kind != STREAM || stream->is_ending ||
	    stream->has_output_ended) {
		return EBADF;
	}
	struct chunk *chunk = allocate(sizeof *chunk + length);
	chunk->next = 0;
	chunk->length = length;
	chunk->written = 0;
	if (length > 0) memcpy(chunk->bytes, bytes, length);
	int is_alone = stream->first == 0;
	if (is_alone) stream->first = chunk;
	else stream->last->next = chunk;
	stream->last = chunk;
	if (is_alone && stream->connection == 0) write_stream(stream);
	return 0;
}

/* What `poll` waits for, `0` for nothing. */
static short wanted_of(const struct handle *handle) {
	if (handle->is_closed || handle->file < 0) return 0;
	if (handle->kind != STREAM) return POLLIN;
	if (handle->connection != 0) return POLLOUT;
	short wanted = 0;
	if (handle->is_reading && !handle->has_input_ended) wanted |= POLLIN;
	if (handle->first != 0) wanted |= POLLOUT;
	return wanted;
}

/* Whether the program goes on for it: a stream only while it does something. */
static int is_active(const struct handle *handle) {
	if (handle->is_closed || !handle->is_referenced) return 0;
	return handle->kind != STREAM || handle->connection != 0 ||
	       wanted_of(handle) != 0;
}

static void take_events(struct handle *handle, short found) {
	if (handle->is_closed || found == 0) return;
	switch (handle->kind) {
		case STREAM:
			if (handle->connection != 0) {
				go_on_connecting(handle, 0);
				if (!handle->is_closed && handle->connection == 0) write_stream(handle);
				return;
			}
			if (handle->first != 0 && (found & ~POLLIN) != 0) write_stream(handle);
			if (!handle->is_closed && handle->is_reading &&
			    !handle->has_input_ended && (found & ~POLLOUT) != 0) {
				read_stream(handle);
			}
			return;
		case SERVER:
			accept_all(handle);
			return;
		case LOOKUP:
			finish_lookup(handle);
			return;
		case WATCHER:
			read_changes(handle);
			return;
		case PROCESS:
			return;
	}
}

/* Waits for the next event or for a timer, `-1` for none and below that `-2`
   less the milliseconds for one the program does not go on for; `0` when
   nothing can come. */
int events_wait(double milliseconds) {
	static struct pollfd *polled;
	static struct handle **owners;
	static size_t room;
	if (first_event != 0) return 1;
	free_handles();
	reap_processes();
	if (first_event != 0) return 1;
	size_t count = 0;
	int goes_on = milliseconds >= 0;
	double left = milliseconds < -1 ? -2 - milliseconds : milliseconds;
	double until = left < 0 ? -1 : milliseconds_now() + left;
	for (struct handle *handle = handles; handle != 0; handle = handle->next) {
		count++;
		if (is_active(handle)) goes_on = 1;
		double due = connection_deadline(handle);
		if (due > 0 && (until < 0 || due < until)) until = due;
	}
	if (!goes_on) return 0;
	if (count + 1 > room) {
		room = count * 2 + 16;
		free(polled);
		free(owners);
		polled = allocate(room * sizeof *polled);
		owners = allocate(room * sizeof *owners);
	}
	nfds_t used = 0;
	polled[used] = (struct pollfd){signal_file(), POLLIN, 0};
	owners[used++] = 0;
	for (struct handle *handle = handles; handle != 0; handle = handle->next) {
		short wanted = wanted_of(handle);
		if (wanted == 0) continue;
		polled[used] = (struct pollfd){handle->file, wanted, 0};
		owners[used++] = handle;
	}
	double wait = until < 0 ? -1 : ceil(until - milliseconds_now());
	int found = poll(polled, used,
	                 until < 0          ? -1
	                 : wait < 0         ? 0
	                 : wait > 1000000000 ? 1000000000
	                                    : (int)wait);
	if (found > 0) {
		for (nfds_t i = 1; i < used; i++) take_events(owners[i], polled[i].revents);
	}
	double now = milliseconds_now();
	for (struct handle *handle = handles; handle != 0; handle = handle->next) {
		double due = connection_deadline(handle);
		if (due > 0 && due <= now) go_on_connecting(handle, 1);
	}
	reap_processes();
	return 1;
}

static struct termios usual_mode;
static int has_usual_mode;

static void restore_mode(void) {
	if (has_usual_mode) tcsetattr(0, TCSADRAIN, &usual_mode);
}

static void set_raw_mode(int is_raw) {
	if (!has_usual_mode) {
		if (tcgetattr(0, &usual_mode) != 0) return;
		has_usual_mode = 1;
		atexit(restore_mode);
	}
	struct termios mode = usual_mode;
	if (is_raw) {
		mode.c_iflag &= (tcflag_t) ~(BRKINT | ICRNL | INPCK | ISTRIP | IXON);
		mode.c_oflag |= ONLCR;
		mode.c_cflag |= CS8;
		mode.c_lflag &= (tcflag_t) ~(ECHO | ICANON | IEXTEN | ISIG);
		mode.c_cc[VMIN] = 1;
		mode.c_cc[VTIME] = 0;
	}
	tcsetattr(0, TCSADRAIN, &mode);
}

static void change_handle(struct handle *handle, const char *setting) {
	struct json *request = read_json(setting, strlen(setting));
	if (request != 0 && request->kind == JSON_LIST && request->first != 0 &&
	    request->first->kind == JSON_TEXT) {
		const struct json *value = request->first->next;
		if (strcmp(request->first->text, "setRawMode") == 0) {
			set_raw_mode(value != 0 && value->kind == JSON_TRUE);
		} else {
			change_socket(handle, request->first);
		}
	}
	free_json(request);
}

/* `id`, what is done with it and a value, a zero between. */
static int control_handle(struct buffer *to, const char *about, size_t length) {
	const char *end = about + length;
	const char *what = about + strlen(about) + 1;
	if (what > end) return EINVAL;
	const char *value = what + strlen(what) + 1;
	if (value > end) value = end;
	struct handle *handle = find_handle((u32)strtoul(about, 0, 10));
	/* It may have closed since: its last events are still to come. */
	if (handle == 0) return 0;
	if (strcmp(what, "pause") == 0) {
		handle->is_reading = 0;
	} else if (strcmp(what, "resume") == 0) {
		handle->is_reading = 1;
	} else if (strcmp(what, "refer") == 0) {
		handle->is_referenced = value[0] == '1';
	} else if (strcmp(what, "close") == 0) {
		if (handle->kind != PROCESS && handle->kind != LOOKUP) close_handle(handle);
	} else if (strcmp(what, "end") == 0) {
		if (handle->kind == STREAM && !handle->is_ending) {
			handle->is_ending = 1;
			if (handle->connection == 0) write_stream(handle);
		}
	} else if (strcmp(what, "set") == 0) {
		change_handle(handle, value);
	} else if (strcmp(what, "kill") == 0 && handle->kind == PROCESS) {
		int number = signal_number(*value == 0 ? "SIGTERM" : value);
		int is_sent = number >= 0 && kill(handle->process, number) == 0;
		add_bytes(to, is_sent ? "1" : "0", 2);
	}
	return 0;
}

/* The input, read only once the program asks for it. */
static int open_input(struct buffer *to) {
	struct handle *input = new_handle(STREAM, 0);
	input->is_owned = 0;
	input->has_output_ended = 1;
	add_format(to, "\"%u\"", input->id);
	return 0;
}

int ask_events(struct buffer *to, int what, const char *about, size_t length) {
	if (what == NEXT_EVENT) {
		take_event(to);
		return 0;
	}
	if (what == CONTROL) return control_handle(to, about, length);
	if (what == OPEN_INPUT) return open_input(to);
	if (what == AWAIT_END) return await_end(to);
	struct json *request = read_json(about, length);
	if (request == 0) return EINVAL;
	int error = what == START_PROCESS ? start_process(to, request)
	            : what == CONNECT     ? start_connection(to, request)
	            : what == LISTEN      ? start_server(to, request)
	            : what == LOOK_UP     ? start_lookup(to, request)
	            : what == WATCH       ? start_watcher(to, request)
	                                  : ENOSYS;
	free_json(request);
	return error;
}

#endif
