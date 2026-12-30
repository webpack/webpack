/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

/* cspell:ignore addrinfo getaddrinfo freeaddrinfo ADDRCONFIG NUMERICHOST socktype sockaddr addrlen inet ntop getsockname getpeername INPROGRESS KEEPIDLE KEEPALIVE NODELAY NONAME NODATA ntohs htons setsockopt getsockopt REUSEADDR V6ONLY */

/* Sockets, servers and the addresses of names. */

#ifndef _WIN32

#ifndef _GNU_SOURCE
#define _GNU_SOURCE
#endif

#include "events.h"

#include <arpa/inet.h>
#include <errno.h>
#include <fcntl.h>
#include <netdb.h>
#include <netinet/in.h>
#include <netinet/tcp.h>
#include <pthread.h>
#include <stdio.h>
#include <stdlib.h>
#include <sys/socket.h>
#include <sys/un.h>
#include <unistd.h>

/* How long one of several addresses is tried, as Node.js has it. */
#define ATTEMPT_TIME 250
#define TEXT_SIZE (INET6_ADDRSTRLEN + 1)

struct address {
	union {
		struct sockaddr any;
		struct sockaddr_in four;
		struct sockaddr_in6 six;
		struct sockaddr_un local;
		struct sockaddr_storage room;
	} as;
	socklen_t size;
};

/* A socket on its way: where it may go, and what became of the first try. */
struct connection {
	struct address *addresses;
	int count;
	int tried;
	int first_error;
	double deadline;
	double local_port;
	char *local_address;
};

/* A name being looked up by a thread, which says so through a pipe. */
struct lookup {
	char *host;
	struct addrinfo hints;
	struct addrinfo *found;
	int error;
	int system_error;
	int told;
	int is_threaded;
	pthread_t thread;
	/* The socket or the server that waits for it, `0` for the program. */
	u32 owner;
	double port;
	double backlog;
	int takes_all;
	int is_six_only;
	int is_ipv4_first;
};

static int is_whole(double number, double most) {
	return number >= 0 && number <= most && number == (double)(s64)number;
}

/* The address a text or a path is; `0` for one that is a name. */
static int read_address(struct address *to, const char *text, u32 port) {
	memset(to, 0, sizeof *to);
	if (inet_pton(AF_INET, text, &to->as.four.sin_addr) == 1) {
		to->as.four.sin_family = AF_INET;
		to->as.four.sin_port = htons((uint16_t)port);
		to->size = sizeof to->as.four;
		return 1;
	}
	struct addrinfo hints;
	struct addrinfo *found;
	memset(&hints, 0, sizeof hints);
	hints.ai_family = AF_INET6;
	hints.ai_flags = AI_NUMERICHOST;
	/* Which knows a scope after a `%` too. */
	if (getaddrinfo(text, 0, &hints, &found) != 0) return 0;
	int is_read = found->ai_addrlen <= sizeof to->as;
	if (is_read) {
		memcpy(&to->as, found->ai_addr, found->ai_addrlen);
		to->as.six.sin6_port = htons((uint16_t)port);
		to->size = found->ai_addrlen;
	}
	freeaddrinfo(found);
	return is_read;
}

static int path_address(struct address *to, const char *path) {
	size_t length = strlen(path);
	memset(to, 0, sizeof *to);
	if (length >= sizeof to->as.local.sun_path) return ENAMETOOLONG;
	to->as.local.sun_family = AF_UNIX;
	memcpy(to->as.local.sun_path, path, length + 1);
	to->size = sizeof to->as.local;
	return 0;
}

/* Writes an address, and gives its port; `-1` for one that is a path. */
static int show_address(const struct address *from, char *text) {
	int family = from->as.any.sa_family;
	text[0] = 0;
	if (family == AF_INET) {
		inet_ntop(AF_INET, &from->as.four.sin_addr, text, TEXT_SIZE);
		return ntohs(from->as.four.sin_port);
	}
	if (family == AF_INET6) {
		inet_ntop(AF_INET6, &from->as.six.sin6_addr, text, TEXT_SIZE);
		return ntohs(from->as.six.sin6_port);
	}
	return -1;
}

static int family_number(const struct address *of) {
	return of->as.any.sa_family == AF_INET6 ? 6 : 4;
}

/* Where the two ends of a socket are, as JSON. */
static void add_ends(struct buffer *to, int file) {
	struct address ends[2];
	char text[TEXT_SIZE];
	const char *names[] = {"local", "remote"};
	add_text(to, "{");
	for (int i = 0; i < 2; i++) {
		memset(&ends[i], 0, sizeof ends[i]);
		ends[i].size = sizeof ends[i].as;
		int failed = i == 0 ? getsockname(file, &ends[i].as.any, &ends[i].size)
		                    : getpeername(file, &ends[i].as.any, &ends[i].size);
		int port = failed != 0 ? -1 : show_address(&ends[i], text);
		if (port < 0) continue;
		add_format(to,
		           "%s\"%sAddress\":\"%s\",\"%sPort\":%d,\"%sFamily\":\"IPv%d\"",
		           to->bytes[to->length - 1] == '{' ? "" : ",", names[i], text,
		           names[i], port, names[i], family_number(&ends[i]));
	}
	add_text(to, "}");
}

/* An error of a socket, with the address and the port it is about. */
static void tell_failure(u32 id, int number, const char *call, int is_worded,
                         const char *address, int port) {
	struct buffer message = {0, 0, 0};
	struct buffer about = {0, 0, 0};
	const char *name = error_name(number);
	add_format(&message, "%s %s", call, name);
	if (is_worded) add_format(&message, ": %s", error_message(number));
	add_format(&message, " %s", address);
	if (port > 0) add_format(&message, ":%d", port);
	add_error(&about, message.bytes, name, number, call);
	add_text(&about, ",\"address\":");
	add_quoted(&about, address);
	if (port != 0) add_format(&about, ",\"port\":%d", port);
	add_text(&about, "}");
	tell(id, "error", about.bytes, 0, 0);
	free(message.bytes);
	free(about.bytes);
}

void free_connection(struct connection *connection) {
	if (connection == 0) return;
	free(connection->addresses);
	free(connection->local_address);
	free(connection);
}

double connection_deadline(const struct handle *handle) {
	return handle->is_closed || handle->connection == 0
	           ? 0
	           : handle->connection->deadline;
}

/* Starts to connect to an address, `EINPROGRESS` while that goes on. */
static int attempt(struct handle *socket_handle, const struct address *to) {
	struct connection *connection = socket_handle->connection;
	int file = socket(to->as.any.sa_family, SOCK_STREAM, 0);
	if (file < 0) return errno;
	set_flags(file, 0);
	socket_handle->file = file;
	if (connection->local_address != 0 || connection->local_port > 0) {
		struct address local;
		const char *text = connection->local_address != 0 ? connection->local_address
		                   : to->as.any.sa_family == AF_INET6 ? "::"
		                                                       : "0.0.0.0";
		int is_on = 1;
		setsockopt(file, SOL_SOCKET, SO_REUSEADDR, &is_on, sizeof is_on);
		if (!read_address(&local, text, (u32)connection->local_port)) return EINVAL;
		if (bind(file, &local.as.any, local.size) != 0) return errno;
	}
	return connect(file, &to->as.any, to->size) == 0 ? 0 : errno;
}

/* Tells that no address could be connected to. */
static void fail_connection(struct handle *handle, int error) {
	struct connection *connection = handle->connection;
	if (connection->count > 1) {
		struct buffer about = {0, 0, 0};
		/* The error Node.js makes of them all has the first one's code alone. */
		add_text(&about, "{\"message\":\"\",\"code\":");
		add_quoted(&about, error_name(connection->first_error));
		add_text(&about, "}");
		tell(handle->id, "error", about.bytes, 0, 0);
		free(about.bytes);
	} else {
		const struct address *to = &connection->addresses[0];
		char text[TEXT_SIZE];
		int port = show_address(to, text);
		tell_failure(handle->id, error, "connect", 0,
		             port < 0 ? to->as.local.sun_path : text, port < 0 ? 0 : port);
	}
	close_handle(handle);
}

static void finish_connection(struct handle *handle) {
	struct buffer about = {0, 0, 0};
	free_connection(handle->connection);
	handle->connection = 0;
	handle->is_reading = 1;
	add_ends(&about, handle->file);
	tell(handle->id, "connect", about.bytes, 0, 0);
	free(about.bytes);
}

/* Tries the addresses after those already tried, until one may answer. */
static void try_next(struct handle *handle, int error) {
	struct connection *connection = handle->connection;
	for (;;) {
		if (error != 0 && connection->first_error == 0) {
			connection->first_error = error;
		}
		if (handle->file >= 0) close(handle->file);
		handle->file = -1;
		if (connection->tried == connection->count) {
			fail_connection(handle, error);
			return;
		}
		int is_last = connection->tried == connection->count - 1;
		error = attempt(handle, &connection->addresses[connection->tried++]);
		if (error == 0) {
			finish_connection(handle);
			return;
		}
		if (error == EINPROGRESS) {
			connection->deadline = is_last ? 0 : milliseconds_now() + ATTEMPT_TIME;
			return;
		}
	}
}

void go_on_connecting(struct handle *handle, int is_late) {
	int error = ETIMEDOUT;
	socklen_t size = sizeof error;
	if (!is_late &&
	    getsockopt(handle->file, SOL_SOCKET, SO_ERROR, &error, &size) != 0) {
		error = errno;
	}
	if (error == 0) finish_connection(handle);
	else try_next(handle, error);
}

static void *look_up(void *given) {
	struct lookup *lookup = given;
	lookup->error = getaddrinfo(lookup->host, 0, &lookup->hints, &lookup->found);
	lookup->system_error = errno;
	ssize_t written = write(lookup->told, "", 1);
	(void)written;
	return 0;
}

static void free_lookup(struct lookup *lookup) {
	if (lookup->found != 0) freeaddrinfo(lookup->found);
	close(lookup->told);
	free(lookup->host);
	free(lookup);
}

/* Starts to look a name up; `0` when there is no room for that. */
static struct handle *open_lookup(const char *host, const struct json *options,
                                  int *error) {
	int ends[2];
	if (pipe(ends) != 0) {
		*error = errno;
		return 0;
	}
	set_flags(ends[0], 0);
	set_flags(ends[1], 1);
	struct lookup *lookup = allocate(sizeof *lookup);
	memset(lookup, 0, sizeof *lookup);
	lookup->host = copy_text(host, strlen(host));
	lookup->told = ends[1];
	double family = json_number(options, "family", 0);
	const struct json *named = json_at(options, "family");
	if (named != 0 && named->kind == JSON_TEXT) {
		family = strcmp(named->text, "IPv4") == 0   ? 4
		         : strcmp(named->text, "IPv6") == 0 ? 6
		                                            : 0;
	}
	/* By the numbers of `dns.js`, those of Linux. */
	u32 hints = sat_u32(json_number(options, "hints", 0));
	lookup->hints.ai_family = family == 4   ? AF_INET
	                          : family == 6 ? AF_INET6
	                                        : AF_UNSPEC;
	lookup->hints.ai_socktype = SOCK_STREAM;
	lookup->hints.ai_flags = ((hints & 8) != 0 ? AI_V4MAPPED : 0) |
	                         ((hints & 16) != 0 ? AI_ALL : 0) |
	                         ((hints & 32) != 0 ? AI_ADDRCONFIG : 0);
	const char *order = json_text(options, "order");
	const struct json *verbatim = json_at(options, "verbatim");
	lookup->is_ipv4_first =
		order != 0 ? strcmp(order, "ipv4first") == 0
		           : verbatim != 0 && verbatim->kind == JSON_FALSE;
	struct handle *handle = new_handle(LOOKUP, ends[0]);
	handle->lookup = lookup;
	*error = pthread_create(&lookup->thread, 0, look_up, lookup);
	if (*error == 0) {
		lookup->is_threaded = 1;
	} else {
		look_up(lookup);
	}
	*error = 0;
	return handle;
}

/* What Node.js calls an error of `getaddrinfo`, and its number. */
static const char *lookup_error(const struct lookup *lookup, int *number) {
	switch (lookup->error) {
		case EAI_NONAME:
#if defined(EAI_NODATA) && EAI_NODATA != EAI_NONAME
		case EAI_NODATA:
#endif
			*number = 3008;
			return "ENOTFOUND";
		case EAI_AGAIN:
			*number = 3001;
			return "EAI_AGAIN";
		case EAI_BADFLAGS:
			*number = 3002;
			return "EAI_BADFLAGS";
		case EAI_FAIL:
			*number = 3004;
			return "EAI_FAIL";
		case EAI_FAMILY:
			*number = 3005;
			return "EAI_FAMILY";
		case EAI_MEMORY:
			*number = 3006;
			return "EAI_MEMORY";
		case EAI_SERVICE:
			*number = 3010;
			return "EAI_SERVICE";
		case EAI_SOCKTYPE:
			*number = 3011;
			return "EAI_SOCKTYPE";
		case EAI_SYSTEM:
			*number = lookup->system_error;
			return error_name(lookup->system_error);
	}
	*number = 3000;
	return "EAI_ADDRFAMILY";
}

static void add_lookup_error(struct buffer *to, const struct lookup *lookup) {
	struct buffer message = {0, 0, 0};
	int number;
	const char *name = lookup_error(lookup, &number);
	add_format(&message, "getaddrinfo %s %s", name, lookup->host);
	add_error(to, message.bytes, name, number, "getaddrinfo");
	add_text(to, "}");
	free(message.bytes);
}

/* The addresses found, in the order asked for; their number. */
static int list_found(const struct lookup *lookup, struct address **to) {
	int count = 0;
	for (const struct addrinfo *one = lookup->found; one != 0;
	     one = one->ai_next) {
		count++;
	}
	struct address *list = allocate((size_t)count * sizeof *list);
	int used = 0;
	for (int turn = 0; turn < 2; turn++) {
		for (const struct addrinfo *one = lookup->found; one != 0;
		     one = one->ai_next) {
			int is_four = one->ai_family == AF_INET;
			if (!is_four && one->ai_family != AF_INET6) continue;
			if (one->ai_addrlen > sizeof list->as) continue;
			if (lookup->is_ipv4_first ? is_four != (turn == 0) : turn == 1) continue;
			memset(&list[used], 0, sizeof list[used]);
			memcpy(&list[used].as, one->ai_addr, one->ai_addrlen);
			list[used++].size = one->ai_addrlen;
		}
	}
	*to = list;
	return used;
}

/* Has the families take turns, the first address's one first. */
static void interleave(struct address *list, int count) {
	struct address *sorted = allocate((size_t)count * sizeof *sorted);
	int places[2] = {0, 0};
	int first = count > 0 ? family_number(&list[0]) : 4;
	int used = 0;
	while (used < count) {
		for (int turn = 0; turn < 2; turn++) {
			int family = turn == 0 ? first : 10 - first;
			while (places[turn] < count &&
			       family_number(&list[places[turn]]) != family) {
				places[turn]++;
			}
			if (places[turn] < count) sorted[used++] = list[places[turn]++];
		}
	}
	memcpy(list, sorted, (size_t)count * sizeof *sorted);
	free(sorted);
}

static void tell_found(u32 id, const struct address *found, const char *host) {
	struct buffer about = {0, 0, 0};
	char text[TEXT_SIZE];
	show_address(found, text);
	add_format(&about, "[null,\"%s\",%d,", text, family_number(found));
	add_quoted(&about, host);
	add_text(&about, "]");
	tell(id, "lookup", about.bytes, 0, 0);
	free(about.bytes);
}

static void set_port(struct address *address, double port) {
	uint16_t number = htons((uint16_t)port);
	if (address->as.any.sa_family == AF_INET6) address->as.six.sin6_port = number;
	else address->as.four.sin_port = number;
}

/* Has a server take connections at an address. */
static void listen_at(struct handle *server, const struct address *at,
                      double backlog, int is_six_only, int is_any) {
	int is_on = 1;
	int family = at->as.any.sa_family;
	char text[TEXT_SIZE];
	int port = show_address(at, text);
	int error = 0;
	server->file = socket(family, SOCK_STREAM, 0);
	if (server->file < 0) error = errno;
	if (error == 0) {
		set_flags(server->file, 0);
		if (family != AF_UNIX) {
			setsockopt(server->file, SOL_SOCKET, SO_REUSEADDR, &is_on, sizeof is_on);
		}
		if (family == AF_INET6) {
			setsockopt(server->file, IPPROTO_IPV6, IPV6_V6ONLY, &is_six_only,
			           sizeof is_six_only);
		}
		int wanted = is_whole(backlog, 65535) && backlog > 0 ? (int)backlog : 511;
		if (bind(server->file, &at->as.any, at->size) != 0 ||
		    listen(server->file, wanted) != 0) {
			error = errno;
			/* What libuv makes of a directory that is not there. */
			if (error == ENOENT && family == AF_UNIX) error = EACCES;
		}
	}
	if (error != 0 && is_any && family == AF_INET6) {
		/* A machine without the newer addresses. */
		struct address other;
		if (server->file >= 0) close(server->file);
		read_address(&other, "0.0.0.0", (u32)port);
		listen_at(server, &other, backlog, 0, 0);
		return;
	}
	if (error != 0) {
		tell_failure(server->id, error, "listen", 1,
		             port < 0 ? at->as.local.sun_path : text, port);
		close_handle(server);
		return;
	}
	struct buffer about = {0, 0, 0};
	if (port < 0) {
		server->path = copy_text(at->as.local.sun_path,
		                         strlen(at->as.local.sun_path));
		add_quoted(&about, server->path);
	} else {
		struct address own;
		memset(&own, 0, sizeof own);
		own.size = sizeof own.as;
		getsockname(server->file, &own.as.any, &own.size);
		port = show_address(&own, text);
		add_format(&about, "{\"address\":\"%s\",\"family\":\"IPv%d\",\"port\":%d}",
		           text, family_number(&own), port);
	}
	tell(server->id, "listening", about.bytes, 0, 0);
	free(about.bytes);
}

/* Goes on with what waited for a name. */
static void answer_owner(const struct lookup *lookup, struct handle *owner) {
	struct buffer error = {0, 0, 0};
	struct address *found = 0;
	int count = lookup->error == 0 ? list_found(lookup, &found) : 0;
	if (count == 0) {
		add_lookup_error(&error, lookup);
		if (owner->kind == STREAM) {
			struct buffer about = {0, 0, 0};
			add_text(&about, "[");
			add_text(&about, error.bytes);
			add_text(&about, ",null,null,");
			add_quoted(&about, lookup->host);
			add_text(&about, "]");
			tell(owner->id, "lookup", about.bytes, 0, 0);
			free(about.bytes);
		}
		tell(owner->id, "error", error.bytes, 0, 0);
		free(error.bytes);
		free(found);
		close_handle(owner);
		return;
	}
	for (int i = 0; i < count; i++) set_port(&found[i], lookup->port);
	if (owner->kind == SERVER) {
		listen_at(owner, &found[0], lookup->backlog, lookup->is_six_only, 0);
		free(found);
		return;
	}
	if (!lookup->takes_all) count = 1;
	for (int i = 0; i < count; i++) tell_found(owner->id, &found[i], lookup->host);
	interleave(found, count);
	owner->connection->addresses = found;
	owner->connection->count = count;
	try_next(owner, 0);
}

static void answer_program(const struct lookup *lookup, u32 id) {
	struct buffer about = {0, 0, 0};
	struct address *found = 0;
	int count = lookup->error == 0 ? list_found(lookup, &found) : 0;
	if (count == 0) {
		add_text(&about, "{\"error\":");
		add_lookup_error(&about, lookup);
	} else {
		add_text(&about, "{\"addresses\":[");
		for (int i = 0; i < count; i++) {
			char text[TEXT_SIZE];
			show_address(&found[i], text);
			add_format(&about, "%s{\"address\":\"%s\",\"family\":%d}",
			           i == 0 ? "" : ",", text, family_number(&found[i]));
		}
		add_text(&about, "]");
	}
	add_text(&about, "}");
	tell(id, "lookup", about.bytes, 0, 0);
	free(about.bytes);
	free(found);
}

void finish_lookup(struct handle *handle) {
	struct lookup *lookup = handle->lookup;
	if (lookup->is_threaded) pthread_join(lookup->thread, 0);
	if (lookup->owner == 0) {
		answer_program(lookup, handle->id);
	} else {
		/* It may be gone since. */
		struct handle *owner = find_handle(lookup->owner);
		if (owner != 0) answer_owner(lookup, owner);
	}
	handle->lookup = 0;
	free_lookup(lookup);
	close_handle(handle);
}

int start_lookup(struct buffer *to, const struct json *request) {
	const char *host = json_text(request, "host");
	if (host == 0) return EINVAL;
	int error = 0;
	struct handle *handle = open_lookup(host, json_at(request, "options"), &error);
	if (handle == 0) return error;
	add_format(to, "\"%u\"", handle->id);
	return 0;
}

int start_connection(struct buffer *to, const struct json *request) {
	const struct json *options = json_at(request, "options");
	const char *path = json_text(options, "path");
	const char *host = json_text(options, "host");
	const char *local = json_text(options, "localAddress");
	double port = json_number(options, "port", 0);
	double local_port = json_number(options, "localPort", 0);
	/* No library is linked that keeps a secret. */
	if (json_is(request, "isSecure")) return ENOSYS;
	if (!is_whole(port, 65535) || !is_whole(local_port, 65535)) return EINVAL;
	struct address address;
	int is_known = 1;
	if (path != 0) {
		int error = path_address(&address, path);
		if (error != 0) return error;
	} else {
		if (host == 0) host = "localhost";
		is_known = read_address(&address, host, (u32)port);
	}
	struct handle *handle = new_handle(STREAM, -1);
	struct connection *connection = allocate(sizeof *connection);
	memset(connection, 0, sizeof *connection);
	handle->connection = connection;
	connection->local_port = local_port;
	if (local != 0) connection->local_address = copy_text(local, strlen(local));
	add_format(to, "\"%u\"", handle->id);
	if (is_known) {
		connection->addresses = allocate(sizeof address);
		connection->addresses[0] = address;
		connection->count = 1;
		try_next(handle, 0);
		return 0;
	}
	int error = 0;
	struct handle *looked = open_lookup(host, options, &error);
	if (looked == 0) {
		tell_error(handle, "error", error, "getaddrinfo");
		close_handle(handle);
		return 0;
	}
	const struct json *selects = json_at(options, "autoSelectFamily");
	double family = json_number(options, "family", 0);
	looked->lookup->owner = handle->id;
	looked->lookup->port = port;
	looked->lookup->takes_all = (selects == 0 || selects->kind == JSON_TRUE) &&
	                            family != 4 && family != 6 && local == 0;
	return 0;
}

int start_server(struct buffer *to, const struct json *request) {
	const char *path = json_text(request, "path");
	const char *host = json_text(request, "host");
	double port = json_number(request, "port", 0);
	double backlog = json_number(request, "backlog", 0);
	int is_six_only = json_is(request, "ipv6Only");
	if (!is_whole(port, 65535)) return EINVAL;
	struct address address;
	if (path != 0) {
		int error = path_address(&address, path);
		if (error != 0) return error;
	} else if (host != 0 && *host != 0 &&
	           !read_address(&address, host, (u32)port)) {
		int error = 0;
		struct handle *looked = open_lookup(host, request, &error);
		if (looked == 0) return error;
		struct handle *server = new_handle(SERVER, -1);
		looked->lookup->owner = server->id;
		looked->lookup->port = port;
		looked->lookup->backlog = backlog;
		looked->lookup->is_six_only = is_six_only;
		add_format(to, "\"%u\"", server->id);
		return 0;
	}
	int is_any = path == 0 && (host == 0 || *host == 0);
	if (is_any) {
		memset(&address, 0, sizeof address);
		address.as.six.sin6_family = AF_INET6;
		address.as.six.sin6_port = htons((uint16_t)port);
		address.size = sizeof address.as.six;
	}
	struct handle *server = new_handle(SERVER, -1);
	add_format(to, "\"%u\"", server->id);
	listen_at(server, &address, backlog, is_six_only, is_any);
	return 0;
}

void accept_all(struct handle *server) {
	/* Not all at once: others wait too. */
	for (int i = 0; i < 64; i++) {
		int file = accept(server->file, 0, 0);
		if (file < 0) {
			if (errno == EINTR || errno == ECONNABORTED) continue;
			/* Without a number left for its file it waits, and so does this. */
			if (errno == EMFILE || errno == ENFILE) usleep(1000);
			return;
		}
		set_flags(file, 0);
		struct handle *socket_handle = new_handle(STREAM, file);
		socket_handle->is_reading = 1;
		struct buffer about = {0, 0, 0};
		add_format(&about, "[\"%u\",", socket_handle->id);
		add_ends(&about, file);
		add_text(&about, "]");
		tell(server->id, "connection", about.bytes, 0, 0);
		free(about.bytes);
	}
}

int change_socket(struct handle *handle, const struct json *request) {
	const struct json *value = request->next;
	int is_on = value != 0 && value->kind == JSON_TRUE;
	if (handle->kind != STREAM || handle->file < 0) return EBADF;
	if (strcmp(request->text, "setNoDelay") == 0) {
		setsockopt(handle->file, IPPROTO_TCP, TCP_NODELAY, &is_on, sizeof is_on);
	} else if (strcmp(request->text, "setKeepAlive") == 0) {
		const struct json *delay = value == 0 ? 0 : value->next;
		int seconds = delay == 0 || delay->kind != JSON_NUMBER
		                  ? 0
		                  : (int)sat_s32(delay->number / 1000);
		setsockopt(handle->file, SOL_SOCKET, SO_KEEPALIVE, &is_on, sizeof is_on);
#ifdef TCP_KEEPIDLE
		int place = TCP_KEEPIDLE;
#else
		int place = TCP_KEEPALIVE;
#endif
		if (is_on && seconds > 0) {
			setsockopt(handle->file, IPPROTO_TCP, place, &seconds, sizeof seconds);
		}
	}
	return 0;
}

#endif
