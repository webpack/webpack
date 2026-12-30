/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

/* cspell:ignore DATAA xorshift errno dirent isatty getcwd environ urandom utsname nodename mkdtemp pread pwrite futimens utimensat CLOEXEC birthtimespec futime mtim atim ctim ETXTBSY geteuid getegid */

/* What a native program needs of its machine: memory, a clock, the output,
   and a way to stop. Linked with the C of `wasm-to-c.js`. */

#ifdef _WIN32
#define _CRT_RAND_S
#endif

#include "runtime.h"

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
#include <sys/mman.h>
#include <sys/utsname.h>
#include <unistd.h>
extern char **environ;
#endif

u32 thrown = 0;
u64 thrown_value = 0;
unsigned char *memory;

/* Twice what 32 bits address, as an offset is added to an address. */
#define RESERVED (((u64)1 << 33) + 65536)

_Noreturn void trap(const char *reason) {
	fflush(stdout);
	fprintf(stderr, "RuntimeError: %s\n", reason);
	abort();
}

static void on_fault(int signal_number) {
	(void)signal_number;
	static const char text[] = "RuntimeError: memory access out of bounds\n";
	fwrite(text, 1, sizeof text - 1, stderr);
	_Exit(134);
}

unsigned char *reserve_memory(void) {
	signal(SIGSEGV, on_fault);
#ifdef _WIN32
	void *start = VirtualAlloc(0, RESERVED, MEM_RESERVE, PAGE_NOACCESS);
	if (start == 0) trap("out of memory");
#else
	signal(SIGBUS, on_fault);
	void *start = mmap(0, RESERVED, PROT_NONE,
	                   MAP_PRIVATE | MAP_ANONYMOUS | MAP_NORESERVE, -1, 0);
	if (start == MAP_FAILED) trap("out of memory");
#endif
	return start;
}

int commit_memory(unsigned char *start, u64 bytes) {
	if (bytes == 0) return 1;
#ifdef _WIN32
	return VirtualAlloc(start, bytes, MEM_COMMIT, PAGE_READWRITE) != 0;
#else
	return mprotect(start, bytes, PROT_READ | PROT_WRITE) == 0;
#endif
}

double host_host_now(void) {
	struct timespec now;
	timespec_get(&now, TIME_UTC);
	return (double)now.tv_sec * 1000.0 + (double)(now.tv_nsec / 1000000);
}

/* What the clocks here show at a time in milliseconds; `0` when unknown. */
static int local_at(double time, struct tm *local, time_t *seconds) {
	*seconds = (time_t)floor(time / 1000.0);
#ifdef _WIN32
	return localtime_s(local, seconds) == 0;
#else
	return localtime_r(seconds, local) != 0;
#endif
}

/* How many minutes local time is ahead of UTC then. */
double host_host_zoneOffset(double time) {
	struct tm local;
	time_t seconds;
	if (!(time - time == 0) || !local_at(time, &local, &seconds)) return 0;
	/* Days since 1970 of a year starting in March, whose last day is a leap one. */
	long long year = (long long)local.tm_year + 1900 - (local.tm_mon < 2);
	long long era = (year >= 0 ? year : year - 399) / 400;
	long long of_era = year - era * 400;
	long long of_year =
		(153 * ((local.tm_mon + 10) % 12) + 2) / 5 + local.tm_mday - 1;
	long long days = era * 146097 + of_era * 365 + of_era / 4 - of_era / 100 +
	                 of_year - 719468;
	long long shown = days * 86400 + local.tm_hour * 3600LL +
	                  local.tm_min * 60LL + local.tm_sec;
	return (double)(shown - (long long)seconds) / 60.0;
}

/* A unit of what the local zone is called then, `0` past the last one. */
double host_host_zoneUnit(double time, double index) {
	struct tm local;
	time_t seconds;
	char name[64];
	if (!(time - time == 0) || !local_at(time, &local, &seconds)) return 0;
	size_t length = strftime(name, sizeof name, "%Z", &local);
	return index < (double)length ? (double)(unsigned char)name[(size_t)index]
	                              : 0;
}

double host_host_random(void) {
	/* xorshift128+, seeded by the clock, as engines do. */
	static u64 state[2];
	if (state[0] == 0) {
		struct timespec now;
		timespec_get(&now, TIME_UTC);
		state[0] = (u64)now.tv_nsec * 0x9e3779b97f4a7c15ull + 1;
		state[1] = (u64)now.tv_sec * 0xbf58476d1ce4e5b9ull + 1;
	}
	u64 first = state[0];
	u64 second = state[1];
	state[0] = second;
	first ^= first << 23;
	first ^= first >> 17 ^ second ^ second >> 26;
	state[1] = first;
	return (double)((first + second) >> 11) * 0x1p-53;
}

/* Writes a string of `strings.js` in memory as UTF-8. */
void write_text(FILE *file, u32 text) {
	u32 length;
	memcpy(&length, memory + text + 4, 4);
	const unsigned char *units = memory + text + 12;
	int is_wide = memory[text + 8] == 2;
	for (u32 i = 0; i < length; i++) {
		u32 unit = units[i];
		if (is_wide) {
			uint16_t wide;
			memcpy(&wide, units + (u64)i * 2, 2);
			unit = wide;
			if (unit >= 0xd800 && unit < 0xdc00 && i + 1 < length) {
				memcpy(&wide, units + (u64)i * 2 + 2, 2);
				if (wide >= 0xdc00 && wide < 0xe000) {
					unit = 0x10000 + ((unit - 0xd800) << 10) + (wide - 0xdc00);
					i++;
				}
			}
			if (unit >= 0xd800 && unit < 0xe000) unit = 0xfffd;
		}
		if (unit < 0x80) {
			putc((int)unit, file);
		} else if (unit < 0x800) {
			putc((int)(0xc0 | unit >> 6), file);
			putc((int)(0x80 | (unit & 63)), file);
		} else if (unit < 0x10000) {
			putc((int)(0xe0 | unit >> 12), file);
			putc((int)(0x80 | (unit >> 6 & 63)), file);
			putc((int)(0x80 | (unit & 63)), file);
		} else {
			putc((int)(0xf0 | unit >> 18), file);
			putc((int)(0x80 | (unit >> 12 & 63)), file);
			putc((int)(0x80 | (unit >> 6 & 63)), file);
			putc((int)(0x80 | (unit & 63)), file);
		}
	}
}

/* What `process` and `fs` ask, by the numbers of `library/node/system.js`: the
   answer is kept until it is taken, a list's items each ended by a zero.
   Processes and sockets are not here: what asks for them is told `ENOSYS`. */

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
	AWAIT_END = 27
};
enum {
	STANDARD_OUTPUT = 1,
	STANDARD_ERROR,
	WRITE_FILE,
	APPEND_FILE,
	WRITE_DESCRIPTOR
};

/* Whether the program waits for its end, and what of that comes next: nothing,
   `beforeExit` or `exit`. */
static int awaits_end;
static int host_ending;

int host_end(int what) {
	host_ending = what;
	return awaits_end;
}

int host_argument_count;
char **host_arguments;

static char *answer;
static size_t answer_length;
static size_t answer_room;

/* Adds bytes to the answer; `0` when memory has no room. */
static int add_bytes(const void *bytes, size_t count) {
	if (answer_length + count > answer_room) {
		size_t room = answer_room * 2 + count + 256;
		char *larger = realloc(answer, room);
		if (larger == 0) return 0;
		answer = larger;
		answer_room = room;
	}
	memcpy(answer + answer_length, bytes, count);
	answer_length += count;
	return 1;
}

static int add_item(const char *text) {
	return add_bytes(text, strlen(text) + 1);
}

static int add_number(double number) {
	char text[40];
	snprintf(text, sizeof text, "%.17g", number);
	return add_item(text);
}

/* A name of the program's memory as C has it, to be freed. */
static char *name_at(u32 at, u32 length) {
	char *name = malloc((size_t)length + 1);
	if (name == 0) trap("out of memory");
	memcpy(name, memory + at, length);
	name[length] = 0;
	return name;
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
		if (!add_bytes(part, count)) errno = ENOMEM;
		if (errno != 0) break;
		most -= count;
	}
	int error = ferror(file) && errno == 0 ? EIO : errno;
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

static int add_found(const struct stat *found) {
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
	return stat(name, &found) == 0 ? add_found(&found) : errno;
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

static int read_some(const char *descriptor, size_t length) {
	const char *end = descriptor + length;
	const char *count = after(descriptor, end);
	const char *position = after(count, end);
	size_t wanted = strtoul(count, 0, 10);
	char *bytes = malloc(wanted + 1);
	if (bytes == 0) return ENOMEM;
	int file = atoi(descriptor);
	ssize_t found = position[0] == 0
	                    ? read(file, bytes, wanted)
	                    : pread(file, bytes, wanted, strtoll(position, 0, 10));
	int error = found < 0 ? errno : 0;
	if (found > 0) add_bytes(bytes, (size_t)found);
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

static int add_error(int number) {
	static const struct {
		int number;
		const char *name;
		const char *message;
	} errors[] = {
		{ENOSYS, "ENOSYS", "function not implemented"},
		{ENOTEMPTY, "ENOTEMPTY", "directory not empty"},
		{ENAMETOOLONG, "ENAMETOOLONG", "name too long"},
		{EBUSY, "EBUSY", "resource busy or locked"},
		{EAGAIN, "EAGAIN", "resource temporarily unavailable"},
		{ENOMEM, "ENOMEM", "not enough memory"},
#ifndef _WIN32
		{ELOOP, "ELOOP", "too many symbolic links encountered"},
		{ETXTBSY, "ETXTBSY", "text file is busy"},
#endif
		{ESRCH, "ESRCH", "no such process"},
	};
	for (size_t i = 0; i < sizeof errors / sizeof errors[0]; i++) {
		if (errors[i].number != number) continue;
		add_item(errors[i].name);
		add_item(errors[i].message);
		return 0;
	}
	add_item("UNKNOWN");
	add_item("unknown error");
	return 0;
}

/* Facts are JSON; the names these hold need no escapes. */
static int add_fact(const char *what) {
#ifdef _WIN32
	(void)what;
	return ENOSYS;
#else
	char text[1024];
	struct utsname names;
	if (uname(&names) != 0) return errno;
	const char *found = strcmp(what, "hostname") == 0  ? names.nodename
	                    : strcmp(what, "release") == 0 ? names.release
	                    : strcmp(what, "version") == 0 ? names.version
	                    : strcmp(what, "machine") == 0 ? names.machine
	                                                   : 0;
	if (found != 0) {
		snprintf(text, sizeof text, "\"%s\"", found);
	} else if (strcmp(what, "parent") == 0) {
		snprintf(text, sizeof text, "%d", (int)getppid());
	} else if (strcmp(what, "user") == 0) {
		snprintf(text, sizeof text, "[%u,%u,%u,%u]", (unsigned)getuid(),
		         (unsigned)getgid(), (unsigned)geteuid(), (unsigned)getegid());
	} else {
		return ENOSYS;
	}
	add_bytes(text, strlen(text));
	return 0;
#endif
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
		add_bytes(&number, 1);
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
			add_item(host_arguments[0]);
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
			return add_error(abs(atoi(name)));
		case FACT:
			return add_fact(name);
		case NEXT_EVENT:
			if (awaits_end && host_ending != 0) {
				const char *event = host_ending == 1 ? "[\"end\",\"beforeExit\",0]\n"
				                                     : "[\"end\",\"exit\",0]\n";
				host_ending = 0;
				add_bytes(event, strlen(event));
			}
			return 0;
		case AWAIT_END:
			awaits_end = 1;
			add_bytes("\"end\"", 5);
			return 0;
#ifndef _WIN32
		case STAT_LINK: {
			struct stat found;
			return lstat(name, &found) == 0 ? add_found(&found) : errno;
		}
		case READ_LINK: {
			ssize_t count = readlink(name, here, sizeof here - 1);
			if (count < 0) return errno;
			here[count] = 0;
			add_item(here);
			return 0;
		}
		case MAKE_TEMPORARY: {
			snprintf(here, sizeof here, "%sXXXXXX", name);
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
			return fstat(atoi(name), &found) == 0 ? add_found(&found) : errno;
		}
#endif
	}
	return ENOSYS;
}

double host_host_ask(double what, u32 at, u32 length) {
	char *name = name_at(at, length);
	answer_length = 0;
	int error = add_answer((int)what, name, length);
	free(name);
	return error == 0 ? (double)answer_length : -(double)error;
}

void host_host_takeAnswer(u32 at) {
	if (answer_length > 0) memcpy(memory + at, answer, answer_length);
	free(answer);
	answer = 0;
	answer_length = 0;
	answer_room = 0;
}

double host_host_give(double what, u32 name_place, u32 name_length, u32 at,
                      u32 length) {
	int kind = (int)what;
	const void *bytes = memory + at;
	if (kind == STANDARD_OUTPUT || kind == STANDARD_ERROR) {
		/* What was printed before goes first. */
		fflush(stdout);
		FILE *output = kind == STANDARD_OUTPUT ? stdout : stderr;
		if (fwrite(bytes, 1, length, output) != length) return -(double)EIO;
		fflush(output);
		return length;
	}
	if (kind > WRITE_DESCRIPTOR) return -(double)ENOSYS;
	char *name = name_at(name_place, name_length);
	if (kind == WRITE_DESCRIPTOR) {
#ifdef _WIN32
		double written = -(double)ENOSYS;
#else
		double written = write_some(name, name_length, bytes, length);
#endif
		free(name);
		return written;
	}
	FILE *file = fopen(name, kind == APPEND_FILE ? "ab" : "wb");
	int error = file == 0 ? errno : 0;
	free(name);
	if (file == 0) return -(double)error;
	if (fwrite(bytes, 1, length, file) != length) error = EIO;
	if (fclose(file) != 0 && error == 0) error = errno;
	return error == 0 ? (double)length : -(double)error;
}

// The calls that have not returned, of which nothing here tells: an error's
// `stack` is its name and message.
double host_host_trace(double count) {
	(void)count;
	return -1;
}

double host_host_traceAt(double index) {
	(void)index;
	return 0;
}

double host_host_traceStop(double place, double stop) {
	(void)place;
	(void)stop;
	return -1;
}

double host_host_traceNumber(double item, double what) {
	(void)item;
	(void)what;
	return 0;
}

u64 host_host_traceText(double item, double what) {
	(void)item;
	(void)what;
	return 0x7ff4000000000001ull;
}

void host_host_exit(double code) {
	fflush(stdout);
	exit((int)code);
}
