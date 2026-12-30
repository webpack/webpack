/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

/* cspell:ignore loadavg getloadavg utsname nodename ifaddrs ifa getifaddrs sll halen meminfo cpuinfo statm geteuid getegid getpwuid sysctl sysctlbyname boottime memsize logicalcpu sdl alen LLADDR inet ntop BOOTTIME AF_PACKET pagesize */

/* What `os` and `process` ask of the machine and the user, as JSON. */

#ifndef _GNU_SOURCE
#define _GNU_SOURCE
#endif

#include "system.h"

#include <errno.h>
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

#ifdef _WIN32

int add_fact(struct buffer *to, const char *what) {
	if (strcmp(what, "constants") != 0) return ENOSYS;
	add_constants(to);
	return 0;
}

#else

#include <arpa/inet.h>
#include <ifaddrs.h>
#include <net/if.h>
#include <netinet/in.h>
#include <pwd.h>
#include <sys/socket.h>
#include <sys/utsname.h>
#include <unistd.h>
#ifdef __APPLE__
#include <net/if_dl.h>
#include <sys/sysctl.h>
#else
#include <netpacket/packet.h>
#endif

extern u32 memory_pages;

#ifdef __APPLE__

static double number_of(const char *name) {
	unsigned char bytes[8] = {0};
	size_t size = sizeof bytes;
	if (sysctlbyname(name, bytes, &size, 0, 0) != 0) return 0;
	u32 small;
	u64 large;
	memcpy(&small, bytes, 4);
	memcpy(&large, bytes, 8);
	return size == 4 ? small : (double)large;
}

static double uptime(void) {
	struct timeval started;
	size_t size = sizeof started;
	if (sysctlbyname("kern.boottime", &started, &size, 0, 0) != 0) return 0;
	return difftime(time(0), started.tv_sec);
}

static double memory_of(int is_free) {
	return is_free ? number_of("vm.page_free_count") * (double)getpagesize()
	               : number_of("hw.memsize");
}

static double resident(void) {
	return 0;
}

/* Which times each has spent the system tells only to its own calls. */
static void add_processors(struct buffer *to) {
	char model[256] = "unknown";
	size_t size = sizeof model;
	sysctlbyname("machdep.cpu.brand_string", model, &size, 0, 0);
	int count = (int)number_of("hw.logicalcpu");
	for (int i = 0; i < count; i++) {
		add_text(to, i == 0 ? "{\"model\":" : ",{\"model\":");
		add_quoted(to, model);
		add_format(to,
		           ",\"speed\":%.0f,\"times\":{\"user\":0,\"nice\":0,\"sys\":0,"
		           "\"idle\":0,\"irq\":0}}",
		           number_of("hw.cpufrequency") / 1e6);
	}
}

#else

static double uptime(void) {
	struct timespec since;
	if (clock_gettime(CLOCK_BOOTTIME, &since) != 0) return 0;
	return (double)since.tv_sec +
	       (double)(since.tv_nsec / 10000000) / 100.0;
}

/* The first number after a name in one of the system's files, `0` for none. */
static double number_in(const char *file, const char *name) {
	char line[512];
	double number = 0;
	FILE *source = fopen(file, "r");
	if (source == 0) return 0;
	while (fgets(line, sizeof line, source) != 0) {
		if (strncmp(line, name, strlen(name)) != 0) continue;
		number = strtod(line + strlen(name), 0);
		break;
	}
	fclose(source);
	return number;
}

static double memory_of(int is_free) {
	return number_in("/proc/meminfo", is_free ? "MemAvailable:" : "MemTotal:") *
	       1024;
}

static double resident(void) {
	unsigned long pages = 0;
	FILE *source = fopen("/proc/self/statm", "r");
	if (source == 0) return 0;
	if (fscanf(source, "%*s %lu", &pages) != 1) pages = 0;
	fclose(source);
	return (double)pages * (double)sysconf(_SC_PAGESIZE);
}

/* The model of each, in order, is in one file and its times in another. */
static void add_processors(struct buffer *to) {
	char line[512];
	FILE *models = fopen("/proc/cpuinfo", "r");
	FILE *times = fopen("/proc/stat", "r");
	double tick = 1000.0 / (double)sysconf(_SC_CLK_TCK);
	int count = 0;
	while (times != 0 && fgets(line, sizeof line, times) != 0) {
		unsigned long long user, nice, system, idle, wait, interrupts;
		/* The first line is of them all. */
		if (line[3] == ' ' || sscanf(line, "cpu%*u %llu %llu %llu %llu %llu %llu", &user, &nice,
		           &system, &idle, &wait, &interrupts) != 6) {
			continue;
		}
		char model[256] = "unknown";
		double speed = 0;
		while (models != 0 && fgets(line, sizeof line, models) != 0 &&
		       line[0] != '\n') {
			char *value = strchr(line, ':');
			if (value == 0) continue;
			value += value[1] == ' ' ? 2 : 1;
			value[strcspn(value, "\n")] = 0;
			if (strncmp(line, "model name", 10) == 0) {
				snprintf(model, sizeof model, "%s", value);
			} else if (strncmp(line, "cpu MHz", 7) == 0) {
				speed = strtod(value, 0);
			}
		}
		add_text(to, count++ == 0 ? "{\"model\":" : ",{\"model\":");
		add_quoted(to, model);
		add_format(to,
		           ",\"speed\":%d,\"times\":{\"user\":%.0f,\"nice\":%.0f,"
		           "\"sys\":%.0f,\"idle\":%.0f,\"irq\":%.0f}}",
		           (int)speed, (double)user * tick, (double)nice * tick,
		           (double)system * tick, (double)idle * tick,
		           (double)interrupts * tick);
	}
	if (models != 0) fclose(models);
	if (times != 0) fclose(times);
}

#endif

/* The address its machine knows an interface by. */
static void find_hardware(const struct ifaddrs *all, const char *name,
                          unsigned char *bytes) {
	memset(bytes, 0, 6);
	for (const struct ifaddrs *one = all; one != 0; one = one->ifa_next) {
		if (one->ifa_addr == 0 || strcmp(one->ifa_name, name) != 0) continue;
#ifdef __APPLE__
		if (one->ifa_addr->sa_family != AF_LINK) continue;
		const struct sockaddr_dl *link = (const void *)one->ifa_addr;
		if (link->sdl_alen == 6) memcpy(bytes, LLADDR(link), 6);
#else
		if (one->ifa_addr->sa_family != AF_PACKET) continue;
		const struct sockaddr_ll *link = (const void *)one->ifa_addr;
		if (link->sll_halen == 6) memcpy(bytes, link->sll_addr, 6);
#endif
		return;
	}
}

static int is_shown(const struct ifaddrs *one) {
	return one->ifa_addr != 0 && one->ifa_netmask != 0 &&
	       (one->ifa_flags & IFF_UP) != 0 &&
	       (one->ifa_flags & IFF_RUNNING) != 0 &&
	       (one->ifa_addr->sa_family == AF_INET ||
	        one->ifa_addr->sa_family == AF_INET6);
}

static void add_interface(struct buffer *to, const struct ifaddrs *all,
                          const struct ifaddrs *one) {
	int is_six = one->ifa_addr->sa_family == AF_INET6;
	const struct sockaddr_in *four = (const void *)one->ifa_addr;
	const struct sockaddr_in6 *six = (const void *)one->ifa_addr;
	const struct sockaddr_in *four_mask = (const void *)one->ifa_netmask;
	const struct sockaddr_in6 *six_mask = (const void *)one->ifa_netmask;
	const void *address = is_six ? (const void *)&six->sin6_addr
	                             : (const void *)&four->sin_addr;
	const void *mask = is_six ? (const void *)&six_mask->sin6_addr
	                          : (const void *)&four_mask->sin_addr;
	char shown[INET6_ADDRSTRLEN] = "";
	char shown_mask[INET6_ADDRSTRLEN] = "";
	unsigned char hardware[6];
	int bits = 0;
	inet_ntop(one->ifa_addr->sa_family, address, shown, sizeof shown);
	inet_ntop(one->ifa_addr->sa_family, mask, shown_mask, sizeof shown_mask);
	for (int i = 0; i < (is_six ? 16 : 4); i++) {
		bits += __builtin_popcount(((const unsigned char *)mask)[i]);
	}
	find_hardware(all, one->ifa_name, hardware);
	add_format(to,
	           "{\"address\":\"%s\",\"netmask\":\"%s\",\"family\":\"IPv%d\","
	           "\"mac\":\"%02x:%02x:%02x:%02x:%02x:%02x\",\"internal\":%s,"
	           "\"cidr\":\"%s/%d\"",
	           shown, shown_mask, is_six ? 6 : 4, hardware[0], hardware[1],
	           hardware[2], hardware[3], hardware[4], hardware[5],
	           (one->ifa_flags & IFF_LOOPBACK) != 0 ? "true" : "false", shown,
	           bits);
	if (is_six) add_format(to, ",\"scopeid\":%u", (unsigned)six->sin6_scope_id);
	add_text(to, "}");
}

static int add_interfaces(struct buffer *to) {
	struct ifaddrs *all;
	if (getifaddrs(&all) != 0) return errno;
	add_text(to, "{");
	int count = 0;
	for (const struct ifaddrs *first = all; first != 0; first = first->ifa_next) {
		if (!is_shown(first)) continue;
		int is_told = 0;
		for (const struct ifaddrs *one = all; one != first; one = one->ifa_next) {
			if (is_shown(one) && strcmp(one->ifa_name, first->ifa_name) == 0) {
				is_told = 1;
			}
		}
		if (is_told) continue;
		if (count++ > 0) add_text(to, ",");
		add_quoted(to, first->ifa_name);
		const char *between = ":[";
		for (const struct ifaddrs *one = first; one != 0; one = one->ifa_next) {
			if (!is_shown(one) || strcmp(one->ifa_name, first->ifa_name) != 0) {
				continue;
			}
			add_text(to, between);
			add_interface(to, all, one);
			between = ",";
		}
		add_text(to, "]");
	}
	add_text(to, "}");
	freeifaddrs(all);
	return 0;
}

static int add_user(struct buffer *to) {
	errno = 0;
	const struct passwd *user = getpwuid(getuid());
	if (user == 0) return errno == 0 ? ENOENT : errno;
	add_format(to, "{\"uid\":%u,\"gid\":%u,\"username\":", (unsigned)user->pw_uid,
	           (unsigned)user->pw_gid);
	add_quoted(to, user->pw_name);
	add_text(to, ",\"homedir\":");
	add_quoted(to, user->pw_dir);
	add_text(to, ",\"shell\":");
	add_quoted(to, user->pw_shell);
	add_text(to, "}");
	return 0;
}

static int add_names(struct buffer *to, const char *what) {
	struct utsname names;
	if (uname(&names) != 0) return errno;
	const char *found = strcmp(what, "hostname") == 0  ? names.nodename
	                    : strcmp(what, "release") == 0 ? names.release
	                    : strcmp(what, "version") == 0 ? names.version
	                    : strcmp(what, "machine") == 0 ? names.machine
	                                                   : 0;
	if (found == 0) return ENOSYS;
	add_quoted(to, found);
	return 0;
}

int add_fact(struct buffer *to, const char *what) {
	if (strcmp(what, "parent") == 0) {
		add_format(to, "%d", (int)getppid());
	} else if (strcmp(what, "user") == 0) {
		add_format(to, "[%u,%u,%u,%u]", (unsigned)getuid(), (unsigned)getgid(),
		           (unsigned)geteuid(), (unsigned)getegid());
	} else if (strcmp(what, "constants") == 0) {
		add_constants(to);
	} else if (strcmp(what, "homedir") == 0) {
		const struct passwd *user = getpwuid(getuid());
		if (user == 0) return ENOENT;
		add_quoted(to, user->pw_dir);
	} else if (strcmp(what, "userInfo") == 0) {
		return add_user(to);
	} else if (strcmp(what, "uptime") == 0) {
		add_format(to, "%.17g", uptime());
	} else if (strcmp(what, "totalmem") == 0) {
		add_format(to, "%.0f", memory_of(0));
	} else if (strcmp(what, "freemem") == 0) {
		add_format(to, "%.0f", memory_of(1));
	} else if (strcmp(what, "loadavg") == 0) {
		double loads[3] = {0, 0, 0};
		if (getloadavg(loads, 3) < 0) return errno;
		add_format(to, "[%.17g,%.17g,%.17g]", loads[0], loads[1], loads[2]);
	} else if (strcmp(what, "cpus") == 0) {
		add_text(to, "[");
		add_processors(to);
		add_text(to, "]");
	} else if (strcmp(what, "networkInterfaces") == 0) {
		return add_interfaces(to);
	} else if (strcmp(what, "memoryUsage") == 0) {
		double heap = (double)memory_pages * 65536;
		double all = resident();
		add_format(to,
		           "{\"rss\":%.0f,\"heapTotal\":%.0f,\"heapUsed\":%.0f,"
		           "\"external\":0,\"arrayBuffers\":0}",
		           all == 0 ? heap : all, heap, heap);
	} else {
		return add_names(to, what);
	}
	return 0;
}

#endif
