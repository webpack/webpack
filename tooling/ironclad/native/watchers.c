/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

/* cspell:ignore inotify EVFILT VNODE kevent kqueue EVTONLY dirent */

/* What changes in files and directories: `inotify` on Linux, `kqueue` on
   macOS, which tells that a directory changed but not what of it. */

#if !defined(_WIN32)

#ifndef _GNU_SOURCE
#define _GNU_SOURCE
#endif

#include "events.h"

#include <dirent.h>
#include <errno.h>
#include <fcntl.h>
#include <stdio.h>
#include <stdlib.h>
#include <sys/stat.h>
#include <unistd.h>

static void tell_change(struct handle *watcher, int is_renamed,
                        const char *name) {
	struct buffer about = {0, 0, 0};
	add_text(&about, is_renamed ? "[\"rename\"," : "[\"change\",");
	add_quoted(&about, name);
	add_text(&about, "]");
	tell(watcher->id, "change", about.bytes, 0, 0);
	free(about.bytes);
}

static const char *last_part(const char *path) {
	const char *slash = strrchr(path, '/');
	return slash == 0 || slash[1] == 0 ? path : slash + 1;
}

#ifdef __linux__

#include <limits.h>
#include <sys/inotify.h>

#define CHANGES                                                                \
	(IN_ATTRIB | IN_CREATE | IN_MODIFY | IN_DELETE | IN_DELETE_SELF |            \
	 IN_MOVE_SELF | IN_MOVED_FROM | IN_MOVED_TO)

/* A directory below the one that is watched, by its number and its path. */
struct below {
	struct below *next;
	int number;
	char *name;
};

struct watched {
	char *path;
	int is_recursive;
	struct below *all;
};

void free_watched(struct watched *watched) {
	if (watched == 0) return;
	while (watched->all != 0) {
		struct below *one = watched->all;
		watched->all = one->next;
		free(one->name);
		free(one);
	}
	free(watched->path);
	free(watched);
}

/* Watches a file or a directory, and those in it when that is asked. */
static int watch_path(int file, struct watched *watched, const char *name,
                      int depth) {
	struct buffer path = {0, 0, 0};
	add_format(&path, *name == 0 ? "%s" : "%s/%s", watched->path, name);
	int number = inotify_add_watch(file, path.bytes, CHANGES);
	if (number < 0) {
		int error = errno;
		free(path.bytes);
		return error;
	}
	struct below *one = allocate(sizeof *one);
	one->next = watched->all;
	one->number = number;
	one->name = copy_text(name, strlen(name));
	watched->all = one;
	DIR *directory =
		watched->is_recursive && depth < 256 ? opendir(path.bytes) : 0;
	if (directory != 0) {
		struct dirent *entry;
		while ((entry = readdir(directory)) != 0) {
			struct stat found;
			struct buffer inner = {0, 0, 0};
			if (strcmp(entry->d_name, ".") == 0 || strcmp(entry->d_name, "..") == 0) {
				continue;
			}
			add_format(&inner, "%s/%s", path.bytes, entry->d_name);
			if (lstat(inner.bytes, &found) == 0 && S_ISDIR(found.st_mode)) {
				inner.length = 0;
				add_format(&inner, *name == 0 ? "%s%s" : "%s/%s", name, entry->d_name);
				/* One that is gone since has nothing to tell. */
				watch_path(file, watched, inner.bytes, depth + 1);
			}
			free(inner.bytes);
		}
		closedir(directory);
	}
	free(path.bytes);
	return 0;
}

int start_watcher(struct buffer *to, const struct json *request) {
	const char *name = json_text(request, "name");
	if (name == 0) return EINVAL;
	int file = inotify_init1(IN_CLOEXEC | IN_NONBLOCK);
	if (file < 0) return errno;
	struct watched *watched = allocate(sizeof *watched);
	memset(watched, 0, sizeof *watched);
	watched->path = copy_text(name, strlen(name));
	watched->is_recursive = json_is(json_at(request, "options"), "recursive");
	int error = watch_path(file, watched, "", 0);
	if (error != 0) {
		free_watched(watched);
		close(file);
		return error;
	}
	struct handle *watcher = new_handle(WATCHER, file);
	watcher->watched = watched;
	add_format(to, "\"%u\"", watcher->id);
	return 0;
}

static void take_change(struct handle *watcher,
                        const struct inotify_event *event) {
	struct watched *watched = watcher->watched;
	const struct below *one = watched->all;
	while (one != 0 && one->number != event->wd) one = one->next;
	if (one == 0 || (event->mask & CHANGES) == 0) return;
	int is_renamed = (event->mask & ~(u32)(IN_ATTRIB | IN_MODIFY | IN_ISDIR)) != 0;
	const char *name = event->len > 0 ? event->name : "";
	/* Of one below, the directory around tells already. */
	if (*name == 0 && *one->name != 0) return;
	struct buffer path = {0, 0, 0};
	if (*name == 0) {
		add_text(&path, last_part(watched->path));
	} else {
		add_format(&path, *one->name == 0 ? "%s%s" : "%s/%s", one->name, name);
	}
	tell_change(watcher, is_renamed, path.bytes);
	if (watched->is_recursive && (event->mask & IN_ISDIR) != 0 &&
	    (event->mask & (IN_CREATE | IN_MOVED_TO)) != 0) {
		watch_path(watcher->file, watched, path.bytes, 0);
	}
	free(path.bytes);
}

void read_changes(struct handle *watcher) {
	union {
		struct inotify_event first;
		char bytes[16 * (sizeof(struct inotify_event) + NAME_MAX + 1)];
	} found;
	ssize_t count = read(watcher->file, found.bytes, sizeof found.bytes);
	size_t at = 0;
	while (count > 0 && at + sizeof(struct inotify_event) <= (size_t)count) {
		const struct inotify_event *event = (const void *)(found.bytes + at);
		take_change(watcher, event);
		at += sizeof *event + event->len;
	}
}

#elif defined(__APPLE__)

#include <sys/event.h>

struct watched {
	char *path;
	int file;
};

void free_watched(struct watched *watched) {
	if (watched == 0) return;
	close(watched->file);
	free(watched->path);
	free(watched);
}

int start_watcher(struct buffer *to, const struct json *request) {
	const char *name = json_text(request, "name");
	if (name == 0) return EINVAL;
	int file = open(name, O_EVTONLY | O_CLOEXEC);
	if (file < 0) return errno;
	int queue = kqueue();
	struct kevent wanted;
	EV_SET(&wanted, file, EVFILT_VNODE, EV_ADD | EV_CLEAR,
	       NOTE_ATTRIB | NOTE_WRITE | NOTE_RENAME | NOTE_DELETE | NOTE_EXTEND, 0, 0);
	if (queue < 0 || kevent(queue, &wanted, 1, 0, 0, 0) != 0) {
		int error = errno;
		if (queue >= 0) close(queue);
		close(file);
		return error;
	}
	fcntl(queue, F_SETFD, FD_CLOEXEC);
	struct watched *watched = allocate(sizeof *watched);
	watched->path = copy_text(name, strlen(name));
	watched->file = file;
	struct handle *watcher = new_handle(WATCHER, queue);
	watcher->watched = watched;
	add_format(to, "\"%u\"", watcher->id);
	return 0;
}

void read_changes(struct handle *watcher) {
	struct kevent found[16];
	struct timespec none = {0, 0};
	struct stat about;
	int count = kevent(watcher->file, 0, 0, found, 16, &none);
	int is_directory = fstat(watcher->watched->file, &about) == 0 &&
	                   S_ISDIR(about.st_mode);
	for (int i = 0; i < count; i++) {
		int is_renamed = is_directory ||
		                 (found[i].fflags & (NOTE_RENAME | NOTE_DELETE)) != 0;
		tell_change(watcher, is_renamed, last_part(watcher->watched->path));
	}
}

#else

struct watched {
	int unused;
};

void free_watched(struct watched *watched) {
	free(watched);
}

int start_watcher(struct buffer *to, const struct json *request) {
	(void)to;
	(void)request;
	(void)tell_change;
	(void)last_part;
	return ENOSYS;
}

void read_changes(struct handle *watcher) {
	(void)watcher;
}

#endif

#endif
