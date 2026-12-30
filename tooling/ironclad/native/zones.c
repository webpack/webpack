/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

/* cspell:ignore strncasecmp TZDIR tzset */

/* The time zones a native program of the dynamic mode knows by name: those of
   the system's time zone database. Windows has none, so there only `UTC` is. */

#include "runtime.h"

#include <ctype.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>

/* What the program asks for, as `library/temporal-zones.js` numbers it. */
enum { ZONE_OFFSET, ZONE_NAME, ZONE_PRIMARY, ZONE_LOCAL, ZONE_LIST };

#define MOST_UNITS 128
#define MOST_ZONES 640

extern u32 wasm_textOf(u64 value);
extern unsigned char *memory;

#ifdef _WIN32

double host_host_zoneData(double what, u64 name, double at) {
	(void)name;
	static const char only[] = "UTC";
	return what >= ZONE_LOCAL && at < 3 ? only[(int)at] : 0;
}

#else

#include <dirent.h>
#include <strings.h>
#include <unistd.h>

static const char *database(void) {
	const char *directory = getenv("TZDIR");
	return directory == 0 ? "/usr/share/zoneinfo" : directory;
}

/* The name of the program's string, `0` when it cannot be a time zone's. */
static int read_name(u64 value, char *name) {
	const unsigned char *text = memory + wasm_textOf(value);
	u32 length;
	memcpy(&length, text + 4, 4);
	if (length == 0 || length >= MOST_UNITS || text[8] == 2) return 0;
	for (u32 i = 0; i < length; i++) {
		unsigned char unit = text[12 + i];
		if (!isalnum(unit) && strchr("/_-+", unit) == 0) return 0;
		name[i] = (char)unit;
	}
	name[length] = 0;
	return name[0] != '/';
}

/* Spells a name as the database does, a directory at a time. */
static int spell_name(const char *name, char *found) {
	char path[1024];
	size_t start = (size_t)snprintf(path, sizeof path, "%s/", database());
	if (start + MOST_UNITS >= sizeof path) return 0;
	size_t used = start;
	for (;;) {
		size_t length = strcspn(name, "/");
		path[used] = 0;
		DIR *directory = opendir(path);
		if (directory == 0) return 0;
		struct dirent *entry;
		int is_found = 0;
		while (!is_found && (entry = readdir(directory)) != 0) {
			is_found = strlen(entry->d_name) == length &&
			           strncasecmp(entry->d_name, name, length) == 0;
			if (is_found) memcpy(path + used, entry->d_name, length);
		}
		closedir(directory);
		if (!is_found) return 0;
		used += length;
		path[used] = 0;
		if (name[length] == 0) break;
		path[used++] = '/';
		name += length + 1;
	}
	FILE *file = fopen(path, "rb");
	if (file == 0) return 0;
	char magic[4];
	int is_zone = fread(magic, 1, 4, file) == 4 && memcmp(magic, "TZif", 4) == 0;
	fclose(file);
	if (is_zone) strcpy(found, path + start);
	return is_zone;
}

/* Finds a name among the ones the database says are another one's, in any
   case: some systems have no file for those. */
static int find_link(const char *name, char *found, char *target) {
	char line[1024];
	snprintf(line, sizeof line, "%s/tzdata.zi", database());
	FILE *file = fopen(line, "r");
	if (file == 0) return 0;
	int is_found = 0;
	while (!is_found && fgets(line, sizeof line, file) != 0) {
		is_found = line[0] == 'L' &&
		           sscanf(line, "L %127s %127s", target, found) == 2 &&
		           strcasecmp(found, name) == 0;
	}
	fclose(file);
	return is_found;
}

/* A name's own spelling, the one it is another name of, and that of its file,
   the last ones asked for kept. */
struct zone {
	char asked[MOST_UNITS];
	char name[MOST_UNITS];
	char primary[MOST_UNITS];
	int is_known;
};

static const struct zone *find_zone(const char *name) {
	static struct zone zones[8];
	static int next = 0;
	for (int i = 0; i < 8; i++) {
		if (strcmp(zones[i].asked, name) == 0) return &zones[i];
	}
	struct zone *zone = &zones[next];
	next = (next + 1) % 8;
	strcpy(zone->asked, name);
	char link[MOST_UNITS];
	int is_link = find_link(name, link, zone->primary);
	int is_file = spell_name(name, zone->name);
	if (is_link && !is_file) strcpy(zone->name, link);
	if (!is_link && is_file) strcpy(zone->primary, zone->name);
	zone->is_known = is_link || is_file;
	return zone;
}

static int compare_names(const void *left, const void *right) {
	return strcmp(left, right);
}

/* The zones the database has that are not another one's name, in order and
   separated by spaces. */
static const char *list_zones(void) {
	static char names[MOST_ZONES][MOST_UNITS];
	static char listed[MOST_ZONES * 40];
	if (listed[0] != 0) return listed;
	int count = 1;
	strcpy(names[0], "UTC");
	char line[1024];
	snprintf(line, sizeof line, "%s/tzdata.zi", database());
	FILE *file = fopen(line, "r");
	while (file != 0 && count < MOST_ZONES &&
	       fgets(line, sizeof line, file) != 0) {
		/* Those without a place are kept for old programs. */
		if (line[0] == 'Z' && sscanf(line, "Z %127s", names[count]) == 1 &&
		    strchr(names[count], '/') != 0 &&
		    strcmp(names[count], "Etc/UTC") != 0 &&
		    strcmp(names[count], "Etc/GMT") != 0) {
			count++;
		}
	}
	if (file != 0) fclose(file);
	qsort(names, (size_t)count, MOST_UNITS, compare_names);
	size_t used = 0;
	for (int i = 0; i < count; i++) {
		size_t length = strlen(names[i]);
		if (used + length + 2 > sizeof listed) break;
		if (used != 0) listed[used++] = ' ';
		memcpy(listed + used, names[i], length + 1);
		used += length;
	}
	return listed;
}

/* The zone clocks here show, as the system names it. */
static void find_local(char *found) {
	const char *set = getenv("TZ");
	char path[1024];
	strcpy(found, "UTC");
	if (set != 0) {
		if (*set == ':') set++;
		if (*set != 0 && strlen(set) < MOST_UNITS) strcpy(found, set);
		return;
	}
	ssize_t length = readlink("/etc/localtime", path, sizeof path - 1);
	if (length < 0) return;
	path[length] = 0;
	char *name = strstr(path, "zoneinfo/");
	if (name != 0 && strlen(name + 9) < MOST_UNITS) strcpy(found, name + 9);
}

/* The offset in seconds of a zone the C library is told clocks here show. */
static double offset_at(const char *name, double seconds) {
	static char before[MOST_UNITS + 1];
	const char *set = getenv("TZ");
	snprintf(before, sizeof before, "%s", set == 0 ? "" : set);
	char zone[MOST_UNITS + 1];
	snprintf(zone, sizeof zone, ":%s", name);
	setenv("TZ", zone, 1);
	tzset();
	time_t time = (time_t)seconds;
	struct tm shown;
	double offset =
		localtime_r(&time, &shown) == 0 ? 0 : (double)shown.tm_gmtoff;
	if (set == 0) unsetenv("TZ");
	else setenv("TZ", before, 1);
	tzset();
	return offset;
}

/* An offset in seconds, or a unit of a text, `0` past its end. */
double host_host_zoneData(double what, u64 value, double at) {
	static char local[MOST_UNITS];
	char name[MOST_UNITS];
	const char *text = local;
	if (what == ZONE_LIST) {
		text = list_zones();
	} else if (what == ZONE_LOCAL) {
		if (at == 0) find_local(local);
	} else {
		if (!read_name(value, name)) return 0;
		const struct zone *zone = find_zone(name);
		if (!zone->is_known) return 0;
		if (what == ZONE_OFFSET) return offset_at(zone->primary, at);
		text = what == ZONE_NAME ? zone->name : zone->primary;
	}
	return at < (double)strlen(text) ? (double)(unsigned char)text[(size_t)at]
	                                 : 0;
}

#endif
