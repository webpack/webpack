/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

/* cspell:ignore DATAA dirent isatty getcwd environ urandom mkdtemp pread pwrite futimens utimensat CLOEXEC birthtimespec futime mtim atim ctim statx stx btime EMPTY_PATH */

/* What `process` and `fs` ask, by the numbers of `library/node/system.js`: the
   answer is kept until it is taken, a list's items each ended by a zero. What
   goes on by itself is in `events.c`. */

#ifdef _WIN32
#define _CRT_RAND_S
#elif !defined(_GNU_SOURCE)
#define _GNU_SOURCE
#endif

#include "system.h"

#include <errno.h>
#include <fcntl.h>
#include <math.h>
#include <signal.h>
#include <stdio.h>
#include <stdlib.h>
#include <sys/stat.h>
#include <time.h>

#ifdef _WIN32
#include <direct.h>
#include <io.h>
#include <windows.h>
#define getcwd _getcwd
#define getpid _getpid
#define isatty _isatty
#define environ _environ
#else
#include <dirent.h>
#include <unistd.h>
extern char **environ;
#endif

extern unsigned char *memory;
extern u32 memory_pages;

int host_argument_count;
char **host_arguments;

static struct buffer answer;

static void add_item(const char *text) {
	add_bytes(&answer, text, strlen(text) + 1);
}

static void add_number(double number) {
	add_format(&answer, "%.17g", number);
	add_bytes(&answer, "", 1);
}

/* Bytes of the program's memory, which must all be there. */
static const char *bytes_at(u32 at, u32 length) {
	if ((u64)at + length > (u64)memory_pages << 16) {
		trap("memory access out of bounds");
	}
	return (const char *)memory + at;
}

/* Reads a whole file, or some of one that never ends. */
static int add_file(const char *name, size_t most) {
	char part[65536];
	FILE *file = fopen(name, "rb");
	if (file == 0) return errno;
	errno = 0;
	while (most > 0) {
		size_t wanted = most < sizeof part ? most : sizeof part;
		size_t count = fread(part, 1, wanted, file);
		if (count == 0) break;
		add_bytes(&answer, part, count);
		most -= count;
	}
	int error = !ferror(file) ? 0 : errno == 0 ? EIO : errno;
	fclose(file);
	return error;
}

static int add_directory(const char *name) {
#ifdef _WIN32
	char pattern[MAX_PATH + 3];
	WIN32_FIND_DATAA found;
	snprintf(pattern, sizeof pattern, "%s\\*", name);
	HANDLE search = FindFirstFileA(pattern, &found);
	if (search == INVALID_HANDLE_VALUE) {
		return GetLastError() == ERROR_DIRECTORY ? ENOTDIR : ENOENT;
	}
	do {
		if (strcmp(found.cFileName, ".") != 0 &&
		    strcmp(found.cFileName, "..") != 0) {
			add_item(found.cFileName);
		}
	} while (FindNextFileA(search, &found));
	FindClose(search);
	return 0;
#else
	struct dirent **items;
	int count = scandir(name, &items, 0, alphasort);
	if (count < 0) return errno;
	for (int i = 0; i < count; i++) {
		const char *item = items[i]->d_name;
		if (strcmp(item, ".") != 0 && strcmp(item, "..") != 0) add_item(item);
		free(items[i]);
	}
	free(items);
	return 0;
#endif
}

/* Adds what is known of a file; `name` is it again, `0` for a descriptor. */
static int add_found(const struct stat *found, const char *name, int file,
                     int follows) {
	(void)name;
	(void)file;
	(void)follows;
	add_number(found->st_mode);
	add_number((double)found->st_size);
#if defined(_WIN32)
	add_number((double)found->st_mtime * 1000.0);
	add_number((double)found->st_atime * 1000.0);
	add_number((double)found->st_ctime * 1000.0);
	add_number((double)found->st_ctime * 1000.0);
#else
#ifdef __APPLE__
	const struct timespec *times[] = {&found->st_mtimespec, &found->st_atimespec,
	                                  &found->st_ctimespec,
	                                  &found->st_birthtimespec};
#else
	const struct timespec *times[] = {&found->st_mtim, &found->st_atim,
	                                  &found->st_ctim, &found->st_ctim};
#endif
	struct timespec born = *times[3];
#ifdef STATX_BTIME
	struct statx more;
	int flags = name == 0 ? AT_EMPTY_PATH : follows ? 0 : AT_SYMLINK_NOFOLLOW;
	if (statx(name == 0 ? file : AT_FDCWD, name == 0 ? "" : name, flags,
	          STATX_BTIME, &more) == 0 &&
	    (more.stx_mask & STATX_BTIME) != 0) {
		born.tv_sec = more.stx_btime.tv_sec;
		born.tv_nsec = more.stx_btime.tv_nsec;
		times[3] = &born;
	}
#endif
	for (int i = 0; i < 4; i++) {
		add_number((double)times[i]->tv_sec * 1000.0 +
		           (double)times[i]->tv_nsec / 1000000.0);
	}
#endif
	add_number((double)found->st_dev);
	add_number((double)found->st_ino);
	add_number((double)found->st_nlink);
	add_number(found->st_uid);
	add_number(found->st_gid);
	add_number((double)found->st_rdev);
#ifdef _WIN32
	add_number(4096);
	add_number(0);
#else
	add_number((double)found->st_blksize);
	add_number((double)found->st_blocks);
#endif
	return 0;
}

static int add_stat(const char *name) {
	struct stat found;
	return stat(name, &found) == 0 ? add_found(&found, name, 0, 1) : errno;
}

/* What `CHANGE` names first, with the parts after it. */
#ifdef _WIN32
static int change(const char *parts, size_t length) {
	(void)parts;
	(void)length;
	return ENOSYS;
}
#else
static const char *after(const char *part, const char *end) {
	const char *next = part + strlen(part) + 1;
	return next > end ? end : next;
}

static struct timespec time_of(const char *text) {
	double seconds = strtod(text, 0);
	double whole = floor(seconds);
	struct timespec time = {(time_t)whole, (long)((seconds - whole) * 1e9)};
	return time;
}

static int change(const char *what, size_t length) {
	const char *end = what + length;
	const char *first = after(what, end);
	const char *second = after(first, end);
	const char *third = after(second, end);
	int descriptor = atoi(first);
	long number = strtol(second, 0, 10);
	int result;
	if (strcmp(what, "mkdir") == 0) {
		result = mkdir(first, (mode_t)number);
	} else if (strcmp(what, "unlink") == 0) {
		result = unlink(first);
	} else if (strcmp(what, "rmdir") == 0) {
		result = rmdir(first);
	} else if (strcmp(what, "rename") == 0) {
		result = rename(first, second);
	} else if (strcmp(what, "link") == 0) {
		result = link(first, second);
	} else if (strcmp(what, "symlink") == 0) {
		result = symlink(first, second);
	} else if (strcmp(what, "chmod") == 0) {
		result = chmod(first, (mode_t)number);
	} else if (strcmp(what, "fchmod") == 0) {
		result = fchmod(descriptor, (mode_t)number);
	} else if (strcmp(what, "chown") == 0) {
		result = chown(first, (uid_t)number, (gid_t)strtol(third, 0, 10));
	} else if (strcmp(what, "utime") == 0) {
		struct timespec times[2] = {time_of(second), time_of(third)};
		result = utimensat(AT_FDCWD, first, times, 0);
	} else if (strcmp(what, "futime") == 0) {
		struct timespec times[2] = {time_of(second), time_of(third)};
		result = futimens(descriptor, times);
	} else if (strcmp(what, "access") == 0) {
		result = access(first, (int)number);
	} else if (strcmp(what, "ftruncate") == 0) {
		result = ftruncate(descriptor, strtoll(second, 0, 10));
	} else if (strcmp(what, "fsync") == 0) {
		result = fsync(descriptor);
	} else if (strcmp(what, "close") == 0) {
		result = close(descriptor);
	} else if (strcmp(what, "chdir") == 0) {
		result = chdir(first);
	} else if (strcmp(what, "kill") == 0) {
		int signal_wanted = signal_number(second);
		if (signal_wanted < 0) return EINVAL;
		result = kill((pid_t)strtol(first, 0, 10), signal_wanted);
	} else {
		return ENOSYS;
	}
	return result == 0 ? 0 : errno;
}

static int open_file(const char *name, size_t length) {
	const char *end = name + length;
	const char *flags = after(name, end);
	const char *mode = after(flags, end);
	int file = open(name, atoi(flags) | O_CLOEXEC, (mode_t)atoi(mode));
	if (file < 0) return errno;
	add_number(file);
	return 0;
}

/* More at once takes memory for nothing: a program reads on after less. */
#define MOST_READ ((size_t)1 << 30)

static int read_some(const char *descriptor, size_t length) {
	const char *end = descriptor + length;
	const char *count = after(descriptor, end);
	const char *position = after(count, end);
	size_t wanted = strtoul(count, 0, 10);
	if (wanted > MOST_READ) wanted = MOST_READ;
	char *bytes = allocate(wanted);
	int file = atoi(descriptor);
	ssize_t found = position[0] == 0
	                    ? read(file, bytes, wanted)
	                    : pread(file, bytes, wanted, strtoll(position, 0, 10));
	int error = found < 0 ? errno : 0;
	if (found > 0) add_bytes(&answer, bytes, (size_t)found);
	free(bytes);
	return error;
}

static double write_some(const char *descriptor, size_t length,
                         const void *bytes, size_t count) {
	const char *position = after(descriptor, descriptor + length);
	int file = atoi(descriptor);
	ssize_t written = position[0] == 0
	                      ? write(file, bytes, count)
	                      : pwrite(file, bytes, count, strtoll(position, 0, 10));
	return written < 0 ? -(double)errno : (double)written;
}
#endif

static double write_file(const char *name, int is_added, const void *bytes,
                         size_t length) {
	FILE *file = fopen(name, is_added ? "ab" : "wb");
	if (file == 0) return -(double)errno;
	int error = fwrite(bytes, 1, length, file) == length ? 0 : EIO;
	if (fclose(file) != 0 && error == 0) error = errno;
	return error == 0 ? (double)length : -(double)error;
}

static int add_platform(void) {
#if defined(_WIN32)
	add_item("win32");
#elif defined(__APPLE__)
	add_item("darwin");
#elif defined(__linux__)
	add_item("linux");
#else
	add_item("unknown");
#endif
#if defined(__x86_64__) || defined(_M_X64)
	add_item("x64");
#elif defined(__aarch64__) || defined(_M_ARM64)
	add_item("arm64");
#else
	add_item("unknown");
#endif
	add_number(getpid());
	return 0;
}

static int add_random(size_t count) {
#ifdef _WIN32
	for (size_t i = 0; i < count; i++) {
		unsigned int number;
		if (rand_s(&number) != 0) return EIO;
		add_bytes(&answer, &number, 1);
	}
	return 0;
#else
	return add_file("/dev/urandom", count);
#endif
}

static int add_real_path(const char *name) {
#ifdef _WIN32
	char *found = _fullpath(0, name, 0);
#else
	char *found = realpath(name, 0);
#endif
	if (found == 0) return errno;
	add_item(found);
	free(found);
	return 0;
}

static int add_answer(int what, const char *name, size_t length) {
	char here[4096];
	switch (what) {
		case READ_FILE: {
			struct stat found;
			if (stat(name, &found) == 0 && (found.st_mode & S_IFMT) == S_IFDIR) {
				return EISDIR;
			}
			return add_file(name, (size_t)-1);
		}
		case READ_DIRECTORY:
			return add_directory(name);
		case STAT:
			return add_stat(name);
		case ENVIRONMENT:
			for (char **item = environ; *item != 0; item++) add_item(*item);
			return 0;
		case ARGUMENTS:
			/* The program is what Node.js runs and the file it runs. */
			if (host_argument_count > 0) add_item(host_arguments[0]);
			for (int i = 0; i < host_argument_count; i++) add_item(host_arguments[i]);
			return 0;
		case WORKING_DIRECTORY:
			if (getcwd(here, sizeof here) == 0) return errno;
			add_item(here);
			return 0;
		case PLATFORM:
			return add_platform();
		case IS_TERMINAL:
			add_item(isatty(atoi(name)) ? "1" : "0");
			return 0;
		case RANDOM_BYTES:
			return add_random(strtoul(name, 0, 10));
		case REAL_PATH:
			return add_real_path(name);
		case CHANGE:
			return change(name, length);
		case ERROR_NAME:
			add_item(error_name(abs(atoi(name))));
			add_item(error_message(abs(atoi(name))));
			return 0;
		case FACT:
			return add_fact(&answer, name);
#ifndef _WIN32
		case STAT_LINK: {
			struct stat found;
			return lstat(name, &found) == 0 ? add_found(&found, name, 0, 0) : errno;
		}
		case READ_LINK: {
			ssize_t count = readlink(name, here, sizeof here - 1);
			if (count < 0) return errno;
			here[count] = 0;
			add_item(here);
			return 0;
		}
		case MAKE_TEMPORARY: {
			int count = snprintf(here, sizeof here, "%sXXXXXX", name);
			if (count < 0 || (size_t)count >= sizeof here) return ENAMETOOLONG;
			if (mkdtemp(here) == 0) return errno;
			add_item(here);
			return 0;
		}
		case OPEN:
			return open_file(name, length);
		case READ:
			return read_some(name, length);
		case STAT_DESCRIPTOR: {
			struct stat found;
			int file = atoi(name);
			return fstat(file, &found) == 0 ? add_found(&found, 0, file, 0) : errno;
		}
#endif
		case NEXT_EVENT:
		case START_PROCESS:
		case CONNECT:
		case LISTEN:
		case LOOK_UP:
		case WATCH:
		case OPEN_INPUT:
		case CONTROL:
		case AWAIT_END:
			return ask_events(&answer, what, name, length);
	}
	return ENOSYS;
}

double host_host_ask(double what, u32 at, u32 length) {
	char *name = copy_text(bytes_at(at, length), length);
	answer.length = 0;
	int error = add_answer((int)what, name, length);
	free(name);
	return error == 0 ? (double)answer.length : -(double)error;
}

void host_host_takeAnswer(u32 at) {
	if (answer.length > 0) {
		bytes_at(at, (u32)answer.length);
		memcpy(memory + at, answer.bytes, answer.length);
	}
	free(answer.bytes);
	answer = (struct buffer){0, 0, 0};
}

double host_host_give(double what, u32 name_place, u32 name_length, u32 at,
                      u32 length) {
	int kind = (int)what;
	const void *bytes = bytes_at(at, length);
	if (kind == STANDARD_OUTPUT || kind == STANDARD_ERROR) {
		/* What was printed before goes first. */
		fflush(stdout);
		FILE *output = kind == STANDARD_OUTPUT ? stdout : stderr;
		errno = 0;
		if (fwrite(bytes, 1, length, output) == length && fflush(output) == 0) {
			return length;
		}
		/* Nothing reads it any more, which ends a program of Node.js too. */
		if (errno == EPIPE) exit(1);
		return -(double)EIO;
	}
	char *name = copy_text(bytes_at(name_place, name_length), name_length);
	double given = -(double)ENOSYS;
	if (kind == RUN_PROCESS) {
		answer.length = 0;
		int error = run_process(&answer, name, name_length, bytes, length);
		given = error == 0 ? (double)answer.length : -(double)error;
	} else if (kind == WRITE_HANDLE) {
		int error = write_handle(name, bytes, length);
		given = error == 0 ? (double)length : -(double)error;
#ifndef _WIN32
	} else if (kind == WRITE_DESCRIPTOR) {
		given = write_some(name, name_length, bytes, length);
#endif
	} else if (kind == WRITE_FILE || kind == APPEND_FILE) {
		given = write_file(name, kind == APPEND_FILE, bytes, length);
	}
	free(name);
	return given;
}
