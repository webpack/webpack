/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

/* cspell:ignore SIGSTKFLT SIGPWR */

/* The errors and signals of the system by their names, as libuv words them. */

#ifndef _GNU_SOURCE
#define _GNU_SOURCE
#endif

#include "system.h"

#include <errno.h>
#include <signal.h>
#include <stdlib.h>
#ifndef _WIN32
#include <dlfcn.h>
#endif

/* An error: its number, name and message, `0` for one Node.js has none for, and
   whether it is one of `os.constants`. */
static const struct {
	int number;
	const char *name;
	const char *message;
	int is_constant;
} errors[] = {
	{E2BIG, "E2BIG", "argument list too long", 1},
	{EACCES, "EACCES", "permission denied", 1},
	{EADDRINUSE, "EADDRINUSE", "address already in use", 1},
	{EADDRNOTAVAIL, "EADDRNOTAVAIL", "address not available", 1},
	{EAFNOSUPPORT, "EAFNOSUPPORT", "address family not supported", 1},
	{EAGAIN, "EAGAIN", "resource temporarily unavailable", 1},
	{EALREADY, "EALREADY", "connection already in progress", 1},
	{EBADF, "EBADF", "bad file descriptor", 1},
#ifndef _WIN32
	{EBADMSG, "EBADMSG", 0, 1},
#endif
	{EBUSY, "EBUSY", "resource busy or locked", 1},
	{ECANCELED, "ECANCELED", "operation canceled", 1},
	{ECHILD, "ECHILD", 0, 1},
	{ECONNABORTED, "ECONNABORTED", "software caused connection abort", 1},
	{ECONNREFUSED, "ECONNREFUSED", "connection refused", 1},
	{ECONNRESET, "ECONNRESET", "connection reset by peer", 1},
	{EDEADLK, "EDEADLK", 0, 1},
	{EDESTADDRREQ, "EDESTADDRREQ", "destination address required", 1},
	{EDOM, "EDOM", 0, 1},
#ifndef _WIN32
	{EDQUOT, "EDQUOT", 0, 1},
#endif
	{EEXIST, "EEXIST", "file already exists", 1},
	{EFAULT, "EFAULT", "bad address in system call argument", 1},
	{EFBIG, "EFBIG", "file too large", 1},
	{EHOSTUNREACH, "EHOSTUNREACH", "host is unreachable", 1},
#ifndef _WIN32
	{EIDRM, "EIDRM", 0, 1},
#endif
	{EILSEQ, "EILSEQ", "illegal byte sequence", 1},
	{EINPROGRESS, "EINPROGRESS", 0, 1},
	{EINTR, "EINTR", "interrupted system call", 1},
	{EINVAL, "EINVAL", "invalid argument", 1},
	{EIO, "EIO", "i/o error", 1},
	{EISCONN, "EISCONN", "socket is already connected", 1},
	{EISDIR, "EISDIR", "illegal operation on a directory", 1},
#ifndef _WIN32
	{ELOOP, "ELOOP", "too many symbolic links encountered", 1},
#endif
	{EMFILE, "EMFILE", "too many open files", 1},
	{EMLINK, "EMLINK", "too many links", 1},
	{EMSGSIZE, "EMSGSIZE", "message too long", 1},
#ifndef _WIN32
	{EMULTIHOP, "EMULTIHOP", 0, 1},
#endif
	{ENAMETOOLONG, "ENAMETOOLONG", "name too long", 1},
	{ENETDOWN, "ENETDOWN", "network is down", 1},
	{ENETRESET, "ENETRESET", 0, 1},
	{ENETUNREACH, "ENETUNREACH", "network is unreachable", 1},
	{ENFILE, "ENFILE", "file table overflow", 1},
	{ENOBUFS, "ENOBUFS", "no buffer space available", 1},
#ifndef _WIN32
	{ENODATA, "ENODATA", "no data available", 1},
#endif
	{ENODEV, "ENODEV", "no such device", 1},
	{ENOENT, "ENOENT", "no such file or directory", 1},
	{ENOEXEC, "ENOEXEC", "exec format error", 1},
	{ENOLCK, "ENOLCK", 0, 1},
#ifndef _WIN32
	{ENOLINK, "ENOLINK", 0, 1},
#endif
	{ENOMEM, "ENOMEM", "not enough memory", 1},
#ifndef _WIN32
	{ENOMSG, "ENOMSG", 0, 1},
#endif
	{ENOPROTOOPT, "ENOPROTOOPT", "protocol not available", 1},
	{ENOSPC, "ENOSPC", "no space left on device", 1},
#ifndef _WIN32
	{ENOSR, "ENOSR", 0, 1},
	{ENOSTR, "ENOSTR", 0, 1},
#endif
	{ENOSYS, "ENOSYS", "function not implemented", 1},
	{ENOTCONN, "ENOTCONN", "socket is not connected", 1},
	{ENOTDIR, "ENOTDIR", "not a directory", 1},
	{ENOTEMPTY, "ENOTEMPTY", "directory not empty", 1},
	{ENOTSOCK, "ENOTSOCK", "socket operation on non-socket", 1},
#ifndef _WIN32
	{ENOTSUP, "ENOTSUP", "operation not supported on socket", 1},
#endif
	{ENOTTY, "ENOTTY", "inappropriate ioctl for device", 1},
	{ENXIO, "ENXIO", "no such device or address", 1},
#ifndef _WIN32
	{EOPNOTSUPP, "EOPNOTSUPP", 0, 1},
	{EOVERFLOW, "EOVERFLOW", "value too large for defined data type", 1},
#endif
	{EPERM, "EPERM", "operation not permitted", 1},
	{EPIPE, "EPIPE", "broken pipe", 1},
#ifndef _WIN32
	{EPROTO, "EPROTO", "protocol error", 1},
#endif
	{EPROTONOSUPPORT, "EPROTONOSUPPORT", "protocol not supported", 1},
	{EPROTOTYPE, "EPROTOTYPE", "protocol wrong type for socket", 1},
	{ERANGE, "ERANGE", "result too large", 1},
	{EROFS, "EROFS", "read-only file system", 1},
	{ESPIPE, "ESPIPE", "invalid seek", 1},
	{ESRCH, "ESRCH", "no such process", 1},
#ifndef _WIN32
	{ESTALE, "ESTALE", 0, 1},
	{ETIME, "ETIME", 0, 1},
#endif
	{ETIMEDOUT, "ETIMEDOUT", "connection timed out", 1},
#ifndef _WIN32
	{ETXTBSY, "ETXTBSY", "text file is busy", 1},
#endif
	{EWOULDBLOCK, "EWOULDBLOCK", 0, 1},
	{EXDEV, "EXDEV", "cross-device link not permitted", 1},
#ifndef _WIN32
	{ESHUTDOWN, "ESHUTDOWN", "cannot send after transport endpoint shutdown", 0},
	{EHOSTDOWN, "EHOSTDOWN", "host is down", 0},
	{ESOCKTNOSUPPORT, "ESOCKTNOSUPPORT", "socket type not supported", 0},
#endif
};

static const struct {
	int number;
	const char *name;
} signals[] = {
#ifndef _WIN32
	{SIGHUP, "SIGHUP"},
#endif
	{SIGINT, "SIGINT"},
#ifndef _WIN32
	{SIGQUIT, "SIGQUIT"},
#endif
	{SIGILL, "SIGILL"},
#ifndef _WIN32
	{SIGTRAP, "SIGTRAP"},
#endif
	{SIGABRT, "SIGABRT"},
#ifndef _WIN32
	{SIGIOT, "SIGIOT"},
	{SIGBUS, "SIGBUS"},
#endif
	{SIGFPE, "SIGFPE"},
#ifndef _WIN32
	{SIGKILL, "SIGKILL"},
	{SIGUSR1, "SIGUSR1"},
#endif
	{SIGSEGV, "SIGSEGV"},
#ifndef _WIN32
	{SIGUSR2, "SIGUSR2"},
	{SIGPIPE, "SIGPIPE"},
	{SIGALRM, "SIGALRM"},
#endif
	{SIGTERM, "SIGTERM"},
#ifndef _WIN32
	{SIGCHLD, "SIGCHLD"},
#endif
#ifdef __linux__
	{SIGSTKFLT, "SIGSTKFLT"},
#endif
#ifndef _WIN32
	{SIGCONT, "SIGCONT"},
	{SIGSTOP, "SIGSTOP"},
	{SIGTSTP, "SIGTSTP"},
	{SIGTTIN, "SIGTTIN"},
	{SIGTTOU, "SIGTTOU"},
	{SIGURG, "SIGURG"},
	{SIGXCPU, "SIGXCPU"},
	{SIGXFSZ, "SIGXFSZ"},
	{SIGVTALRM, "SIGVTALRM"},
	{SIGPROF, "SIGPROF"},
	{SIGWINCH, "SIGWINCH"},
	{SIGIO, "SIGIO"},
#endif
#ifdef __linux__
	{SIGPOLL, "SIGPOLL"},
	{SIGPWR, "SIGPWR"},
#endif
#ifndef _WIN32
	{SIGSYS, "SIGSYS"},
#endif
};

#define COUNT(list) (sizeof list / sizeof list[0])

const char *error_name(int number) {
	for (size_t i = 0; i < COUNT(errors); i++) {
		if (errors[i].number == number && errors[i].message != 0) {
			return errors[i].name;
		}
	}
	return "UNKNOWN";
}

const char *error_message(int number) {
	for (size_t i = 0; i < COUNT(errors); i++) {
		if (errors[i].number == number && errors[i].message != 0) {
			return errors[i].message;
		}
	}
	return "unknown error";
}

/* The number of a signal by its name, or by itself; `-1` for none. */
int signal_number(const char *name) {
	char *end;
	long number = strtol(name, &end, 10);
	if (end != name && *end == 0) {
		return number >= 0 && number < 128 ? (int)number : -1;
	}
	for (size_t i = 0; i < COUNT(signals); i++) {
		if (strcmp(signals[i].name, name) == 0) return signals[i].number;
	}
	return -1;
}

const char *signal_name(int number) {
	for (size_t i = 0; i < COUNT(signals); i++) {
		if (signals[i].number == number) return signals[i].name;
	}
	return "SIGKILL";
}

void add_constants(struct buffer *to) {
	add_text(to, "{\"UV_UDP_REUSEADDR\":4,\"dlopen\":{");
#ifndef _WIN32
	add_format(to,
	           "\"RTLD_LAZY\":%d,\"RTLD_NOW\":%d,\"RTLD_GLOBAL\":%d,"
	           "\"RTLD_LOCAL\":%d",
	           RTLD_LAZY, RTLD_NOW, RTLD_GLOBAL, RTLD_LOCAL);
#endif
#ifdef RTLD_DEEPBIND
	add_format(to, ",\"RTLD_DEEPBIND\":%d", RTLD_DEEPBIND);
#endif
	add_text(to, "},\"errno\":{");
	const char *between = "";
	for (size_t i = 0; i < COUNT(errors); i++) {
		if (!errors[i].is_constant) continue;
		add_format(to, "%s\"%s\":%d", between, errors[i].name, errors[i].number);
		between = ",";
	}
	add_text(to, "},\"signals\":{");
	for (size_t i = 0; i < COUNT(signals); i++) {
		add_format(to, "%s\"%s\":%d", i == 0 ? "" : ",", signals[i].name,
		           signals[i].number);
	}
	add_text(to,
	         "},\"priority\":{\"PRIORITY_LOW\":19,\"PRIORITY_BELOW_NORMAL\":10,"
	         "\"PRIORITY_NORMAL\":0,\"PRIORITY_ABOVE_NORMAL\":-7,"
	         "\"PRIORITY_HIGH\":-14,\"PRIORITY_HIGHEST\":-20}}");
}
