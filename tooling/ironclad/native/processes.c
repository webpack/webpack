/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

/* cspell:ignore execvp setgroups setsid setgid setuid socketpair WNOHANG WIFEXITED WEXITSTATUS WTERMSIG spawnargs nfds revents DUPFD CLOEXEC sigprocmask SETMASK */

/* Processes the program starts, and those it waits for the end of. */

#ifndef _WIN32

#ifndef _GNU_SOURCE
#define _GNU_SOURCE
#endif

#include "events.h"

#include <errno.h>
#include <fcntl.h>
#include <grp.h>
#include <math.h>
#include <poll.h>
#include <signal.h>
#include <stdio.h>
#include <stdlib.h>
#include <sys/socket.h>
#include <sys/wait.h>
#include <unistd.h>

#define MOST_STREAMS 1024

extern char **environ;

/* A process to start: `files` is what each of its streams is, `-1` for none,
   `ours` the other end of one that is a pipe. */
struct start {
	const char *file;
	const char *directory;
	char **arguments;
	char **environment;
	const struct json *options;
	int count;
	int *files;
	int *ours;
	char *is_ours;
};

/* What is told of the end of a child, by its signal. */
static int signal_ends[2] = {-1, -1};

static void on_child(int signal_received) {
	int error = errno;
	(void)signal_received;
	/* One that is full tells already. */
	if (write(signal_ends[1], "", 1) < 0) errno = error;
	errno = error;
}

static void watch_children(void) {
	if (signal_ends[0] != -1 || pipe(signal_ends) != 0) return;
	set_flags(signal_ends[0], 0);
	set_flags(signal_ends[1], 0);
	/* What a process does not read is no reason to stop. */
	signal(SIGPIPE, SIG_IGN);
	struct sigaction action;
	memset(&action, 0, sizeof action);
	action.sa_handler = on_child;
	action.sa_flags = SA_RESTART | SA_NOCLDSTOP;
	sigemptyset(&action.sa_mask);
	sigaction(SIGCHLD, &action, 0);
}

int signal_file(void) {
	return signal_ends[0];
}

static int count_items(const struct json *list) {
	int count = 0;
	if (list == 0) return 0;
	for (const struct json *item = list->first; item != 0; item = item->next) {
		count++;
	}
	return count;
}

static int text_items(const struct json *list) {
	if (list == 0) return 1;
	for (const struct json *item = list->first; item != 0; item = item->next) {
		if (item->kind != JSON_TEXT) return 0;
	}
	return 1;
}

static void free_start(struct start *start) {
	for (int i = 0; i < start->count; i++) {
		if (start->is_ours[i] && start->files[i] >= 0) close(start->files[i]);
		if (start->ours[i] >= 0) close(start->ours[i]);
	}
	if (start->environment != 0) {
		for (char **item = start->environment; *item != 0; item++) free(*item);
	}
	free(start->environment);
	free(start->arguments);
	free(start->files);
	free(start->ours);
	free(start->is_ours);
}

/* Opens what one of the streams is. */
static int open_stream(struct start *start, int place,
                       const struct json *item) {
	if (item->kind == JSON_NUMBER) {
		if (!(item->number >= 0 && item->number < 1 << 30)) return EBADF;
		start->files[place] = (int)item->number;
		return 0;
	}
	if (item->kind != JSON_TEXT) return EINVAL;
	if (strcmp(item->text, "inherit") == 0) {
		start->files[place] = place;
	} else if (strcmp(item->text, "pipe") == 0) {
		int ends[2];
		if (socketpair(AF_UNIX, SOCK_STREAM, 0, ends) != 0) return errno;
		set_flags(ends[0], 0);
		set_flags(ends[1], 1);
		start->ours[place] = ends[0];
		start->files[place] = ends[1];
		start->is_ours[place] = 1;
	} else if (place < 3) {
		start->files[place] = open("/dev/null", O_RDWR | O_CLOEXEC);
		if (start->files[place] < 0) return errno;
		start->is_ours[place] = 1;
	}
	return 0;
}

/* Reads what a process is started with; `free_start` follows in any case. */
static int read_start(struct start *start, const struct json *request) {
	memset(start, 0, sizeof *start);
	const struct json *options = json_at(request, "options");
	const struct json *args = json_at(request, "args");
	const struct json *streams = json_at(options, "stdio");
	const struct json *environment = json_at(options, "env");
	int count = count_items(streams);
	if (count > MOST_STREAMS) return EINVAL;
	size_t places = (size_t)(count < 3 ? 3 : count);
	start->options = options;
	start->files = allocate(places * sizeof *start->files);
	start->ours = allocate(places * sizeof *start->ours);
	start->is_ours = allocate(places);
	memset(start->is_ours, 0, places);
	for (size_t i = 0; i < places; i++) start->files[i] = start->ours[i] = -1;
	start->count = (int)places;
	start->file = json_text(request, "file");
	start->directory = json_text(options, "cwd");
	if (start->file == 0 || !text_items(args) || !text_items(environment)) {
		return EINVAL;
	}
	start->arguments =
		allocate(((size_t)count_items(args) + 2) * sizeof *start->arguments);
	const char *name = json_text(options, "argv0");
	char **argument = start->arguments;
	*argument++ = (char *)(name == 0 ? start->file : name);
	if (args != 0) {
		for (const struct json *item = args->first; item != 0; item = item->next) {
			*argument++ = item->text;
		}
	}
	*argument = 0;
	size_t variables = (size_t)count_items(environment);
	start->environment = allocate((variables + 1) * sizeof *start->environment);
	char **variable = start->environment;
	*variable = 0;
	if (environment != 0) {
		for (const struct json *item = environment->first; item != 0;
		     item = item->next) {
			if (item->name == 0) return EINVAL;
			struct buffer text = {0, 0, 0};
			add_format(&text, "%s=%s", item->name, item->text);
			*variable++ = text.bytes;
			*variable = 0;
		}
	}
	int place = 0;
	if (streams == 0) return 0;
	for (const struct json *item = streams->first; item != 0; item = item->next) {
		int error = open_stream(start, place++, item);
		if (error != 0) return error;
	}
	return 0;
}

/* What the new process does before it is another program: it tells the error of
   what failed through a pipe that closes when nothing does. */
static _Noreturn void become(const struct start *start, int told) {
	double user = json_number(start->options, "uid", -1);
	double group = json_number(start->options, "gid", -1);
	int files[MOST_STREAMS];
	sigset_t none;
	sigemptyset(&none);
	signal(SIGPIPE, SIG_DFL);
	signal(SIGCHLD, SIG_DFL);
	sigprocmask(SIG_SETMASK, &none, 0);
	if (json_is(start->options, "detached")) setsid();
	/* First past the places they go to, as one may stand in another one's. */
	told = fcntl(told, F_DUPFD_CLOEXEC, start->count);
	for (int i = 0; i < start->count; i++) {
		files[i] = start->files[i] < 0
		               ? -1
		               : fcntl(start->files[i], F_DUPFD_CLOEXEC, start->count);
		if (start->files[i] >= 0 && files[i] < 0) goto failed;
	}
	for (int i = 0; i < start->count; i++) {
		if (files[i] >= 0 && dup2(files[i], i) < 0) goto failed;
	}
	if (start->directory != 0 && chdir(start->directory) != 0) goto failed;
	if ((user >= 0 || group >= 0) && geteuid() == 0) setgroups(0, 0);
	if (group >= 0 && setgid((gid_t)group) != 0) goto failed;
	if (user >= 0 && setuid((uid_t)user) != 0) goto failed;
	environ = start->environment;
	execvp(start->file, start->arguments);
failed:;
	int error = errno;
	ssize_t written = write(told, &error, sizeof error);
	(void)written;
	_exit(127);
}

/* Starts the process, `0` when it runs. */
static int run_start(const struct start *start, pid_t *process) {
	int told[2];
	int error = 0;
	if (pipe(told) != 0) return errno;
	fcntl(told[0], F_SETFD, FD_CLOEXEC);
	fcntl(told[1], F_SETFD, FD_CLOEXEC);
	fflush(stdout);
	fflush(stderr);
	watch_children();
	pid_t id = fork();
	if (id == 0) become(start, told[1]);
	if (id < 0) error = errno;
	close(told[1]);
	if (id > 0) {
		ssize_t count;
		do {
			count = read(told[0], &error, sizeof error);
		} while (count < 0 && errno == EINTR);
		if (count != sizeof error) error = 0;
		if (error != 0) {
			while (waitpid(id, 0, 0) < 0 && errno == EINTR) continue;
		}
	}
	close(told[0]);
	*process = id;
	return error;
}

/* The error of a process that did not start or had to be stopped. */
static void add_start_error(struct buffer *to, const struct json *request,
                            const char *call, int number) {
	struct buffer name = {0, 0, 0};
	struct buffer message = {0, 0, 0};
	const char *file = json_text(request, "file");
	const struct json *args = json_at(request, "args");
	add_format(&name, "%s %s", call, file == 0 ? "" : file);
	add_format(&message, "%s %s", name.bytes, error_name(number));
	add_error(to, message.bytes, error_name(number), number, name.bytes);
	add_text(to, ",\"path\":");
	add_quoted(to, file == 0 ? "" : file);
	add_text(to, ",\"spawnargs\":[");
	const struct json *item = args == 0 ? 0 : args->first;
	for (int i = 0; item != 0; item = item->next) {
		if (i++ > 0) add_text(to, ",");
		add_quoted(to, item->text == 0 ? "" : item->text);
	}
	add_text(to, "]}");
	free(name.bytes);
	free(message.bytes);
}

/* Whether Node.js tells of an error later, instead of throwing it. */
static int is_told_later(int error) {
	return error == EACCES || error == EAGAIN || error == EMFILE ||
	       error == ENFILE || error == ENOENT;
}

int start_process(struct buffer *to, const struct json *request) {
	struct start start;
	pid_t process = 0;
	int error = read_start(&start, request);
	if (error == 0) error = run_start(&start, &process);
	if (error != 0 && !is_told_later(error)) {
		free_start(&start);
		return error;
	}
	struct handle *child = new_handle(PROCESS, -1);
	child->process = process;
	add_format(to, "{\"id\":\"%u\",", child->id);
	if (error == 0) add_format(to, "\"pid\":%d,", (int)process);
	add_text(to, "\"streams\":[");
	int count = count_items(json_at(start.options, "stdio"));
	for (int i = 0; i < count; i++) {
		if (i > 0) add_text(to, ",");
		if (start.ours[i] < 0) {
			add_text(to, "null");
			continue;
		}
		struct handle *stream = new_handle(STREAM, start.ours[i]);
		start.ours[i] = -1;
		stream->is_reading = i > 0;
		stream->has_input_ended = i == 0;
		stream->has_output_ended = i == 1 || i == 2;
		add_format(to, "\"%u\"", stream->id);
	}
	add_text(to, "]}");
	if (error != 0) {
		struct buffer about = {0, 0, 0};
		add_start_error(&about, request, "spawn", error);
		tell(child->id, "error", about.bytes, 0, 0);
		free(about.bytes);
		close_handle(child);
	}
	free_start(&start);
	return 0;
}

/* Tells of the processes that ended. */
void reap_processes(void) {
	char bytes[64];
	if (signal_ends[0] == -1) return;
	while (read(signal_ends[0], bytes, sizeof bytes) > 0) continue;
	for (struct handle *child = next_process(0); child != 0;
	     child = next_process(child)) {
		int status;
		if (waitpid(child->process, &status, WNOHANG) != child->process) continue;
		char about[64];
		if (WIFEXITED(status)) {
			snprintf(about, sizeof about, "[%d,null]", WEXITSTATUS(status));
		} else {
			snprintf(about, sizeof about, "[null,\"%s\"]",
			         signal_name(WTERMSIG(status)));
		}
		tell(child->id, "exit", about, 0, 0);
		close_handle(child);
	}
}

/* A process the program waits for: what it was given so far, and what each of
   its streams wrote. */
struct run {
	pid_t process;
	size_t given;
	size_t written;
	/* Why it took no more of its input, which does not stop it. */
	int input_error;
	struct buffer *outputs;
};

/* Gives and takes what the streams are ready for, `0` when none is left. */
static int serve_streams(struct start *start, struct run *run,
                         const char *input, size_t count, double until) {
	struct pollfd polled[MOST_STREAMS];
	nfds_t used = 0;
	int is_any = 0;
	for (int i = 0; i < start->count; i++) {
		int is_input = i == 0;
		polled[used++] =
			(struct pollfd){start->ours[i], is_input ? POLLOUT : POLLIN, 0};
		if (start->ours[i] >= 0) is_any = 1;
	}
	if (!is_any) return 0;
	double wait = until < 0 ? -1 : ceil(until - milliseconds_now());
	int found = poll(polled, used,
	                 until < 0            ? -1
	                 : wait < 0           ? 0
	                 : wait > 1000000000 ? 1000000000
	                                      : (int)wait);
	if (found <= 0) return 1;
	for (int i = 0; i < start->count; i++) {
		static char bytes[65536];
		ssize_t moved;
		if (start->ours[i] < 0 || polled[i].revents == 0) continue;
		if (i == 0) {
			/* Without any it only learns that none comes. */
			moved = run->given == count
			            ? 0
			            : write(start->ours[i], input + run->given, count - run->given);
			if (moved > 0) run->given += (size_t)moved;
			if (moved >= 0 && run->given < count) continue;
		} else {
			moved = read(start->ours[i], bytes, sizeof bytes);
			if (moved > 0) {
				add_bytes(&run->outputs[i], bytes, (size_t)moved);
				run->written += (size_t)moved;
				continue;
			}
		}
		if (moved < 0 && (errno == EINTR || errno == EAGAIN)) continue;
		if (moved < 0 && i == 0) run->input_error = errno;
		close(start->ours[i]);
		start->ours[i] = -1;
	}
	return 1;
}

/* Waits for the end of the process, until it is late; `0` when it is. */
static int await_process(pid_t process, int *status, double until) {
	for (;;) {
		pid_t found = waitpid(process, status, until < 0 ? 0 : WNOHANG);
		if (found == process) return 1;
		if (found < 0 && errno != EINTR) return 1;
		if (until < 0) continue;
		double left = until - milliseconds_now();
		if (left <= 0) return 0;
		/* What tells of the end of a child wakes this. */
		struct pollfd told = {signal_ends[0], POLLIN, 0};
		poll(&told, 1, left > 50 ? 50 : (int)left + 1);
	}
}

int run_process(struct buffer *to, const char *text, size_t length,
                const void *input, size_t count) {
	struct json *request = read_json(text, length);
	struct start start;
	struct run run = {0, 0, 0, 0, 0};
	int status = 0;
	if (request == 0) return EINVAL;
	int error = read_start(&start, request);
	int streams = count_items(json_at(start.options, "stdio"));
	if (error == 0) error = run_start(&start, &run.process);
	if (error != 0) {
		add_text(to, "{\"pid\":0,\"status\":null,\"signal\":null,\"error\":");
		add_start_error(to, request, "spawnSync", error);
		add_text(to, ",\"lengths\":[]}\n");
		free_start(&start);
		free_json(request);
		return 0;
	}
	run.outputs = allocate((size_t)start.count * sizeof *run.outputs);
	memset(run.outputs, 0, (size_t)start.count * sizeof *run.outputs);
	char *is_read = allocate((size_t)start.count);
	for (int i = 0; i < start.count; i++) {
		is_read[i] = i > 0 && start.ours[i] >= 0;
		/* Or its end would never come. */
		if (start.is_ours[i]) close(start.files[i]);
		start.is_ours[i] = 0;
	}
	double limit = json_number(start.options, "timeout", 0);
	double most = json_number(start.options, "maxBuffer", 0);
	const char *name = json_text(start.options, "killSignal");
	int number = name == 0 ? SIGTERM : signal_number(name);
	double until = limit > 0 ? milliseconds_now() + limit : -1;
	int problem = 0;
	while (serve_streams(&start, &run, input, count, until)) {
		if (most > 0 && (double)run.written > most) problem = ENOBUFS;
		else if (until >= 0 && milliseconds_now() >= until) problem = ETIMEDOUT;
		if (problem != 0) break;
	}
	if (problem == 0 && !await_process(run.process, &status, until)) {
		problem = ETIMEDOUT;
	}
	if (problem != 0) {
		kill(run.process, number < 0 ? SIGTERM : number);
		await_process(run.process, &status, -1);
	}
	if (problem == 0) problem = run.input_error;
	add_format(to, "{\"pid\":%d,", (int)run.process);
	if (WIFEXITED(status)) {
		add_format(to, "\"status\":%d,\"signal\":null", WEXITSTATUS(status));
	} else {
		add_format(to, "\"status\":null,\"signal\":\"%s\"",
		           signal_name(WTERMSIG(status)));
	}
	if (problem != 0) {
		add_text(to, ",\"error\":");
		add_start_error(to, request, "spawnSync", problem);
	}
	add_text(to, ",\"lengths\":[");
	for (int i = 0; i < streams; i++) {
		if (i > 0) add_text(to, ",");
		if (is_read[i]) add_format(to, "%zu", run.outputs[i].length);
		else add_text(to, "-1");
	}
	add_text(to, "]}\n");
	for (int i = 0; i < start.count; i++) {
		if (run.outputs[i].length > 0) {
			add_bytes(to, run.outputs[i].bytes, run.outputs[i].length);
		}
		free(run.outputs[i].bytes);
	}
	free(run.outputs);
	free(is_read);
	free_start(&start);
	free_json(request);
	return 0;
}

#endif
