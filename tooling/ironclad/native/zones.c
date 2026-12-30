/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

/* cspell:ignore strncasecmp TZDIR tzset */

/* The time zones a native program of the dynamic mode knows by name: those of
   the system's time zone database. Windows has none, so there only `UTC` is.
   And what the clocks here show, with the name of that. */

#include "runtime.h"

#include <ctype.h>
#include <math.h>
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

/* What each zone is called, as Node.js calls it: written by `zone-names.js`. */
extern const char zone_names[];

/* What the clocks here show at a time in milliseconds; `0` when unknown. */
static int local_at(double time, struct tm *local, time_t *seconds) {
	*seconds = (time_t)floor(time / 1000.0);
#ifdef _WIN32
	return localtime_s(local, seconds) == 0;
#else
	return localtime_r(seconds, local) != 0;
#endif
}

/* How many days after 1970 started a date is, its month counted from 0. */
static long long days_until(long long year, int month, int day) {
	/* In years starting in March, whose last day is a leap one. */
	year -= month < 2;
	long long era = (year >= 0 ? year : year - 399) / 400;
	long long of_era = year - era * 400;
	long long of_year = (153 * ((month + 10) % 12) + 2) / 5 + day - 1;
	return era * 146097 + of_era * 365 + of_era / 4 - of_era / 100 + of_year -
	       719468;
}

/* How many minutes local time is ahead of UTC then. */
double host_host_zoneOffset(double time) {
	struct tm local;
	time_t seconds;
	if (!(time - time == 0) || !local_at(time, &local, &seconds)) return 0;
	long long days =
		days_until((long long)local.tm_year + 1900, local.tm_mon, local.tm_mday);
	long long shown = days * 86400 + local.tm_hour * 3600LL +
	                  local.tm_min * 60LL + local.tm_sec;
	return (double)(shown - (long long)seconds) / 60.0;
}

/* A unit of a UTF-8 text by its number, `0` past the end. */
static double unit_at(const char *text, double index) {
	const unsigned char *at = (const unsigned char *)text;
	for (double left = index;; left--) {
		u32 first = *at++;
		if (first >= 0xc0 && first < 0xf0) {
			int is_three = first >= 0xe0;
			first &= is_three ? 15 : 31;
			for (int i = 0; i <= is_three; i++) first = first << 6 | (*at++ & 63);
		}
		if (first == 0 || left <= 0) return first;
	}
}

/* What a zone is called, or how far it is from UTC in minutes. */
static void name_zone(const char *zone, double offset, int is_summer,
                      char *name, size_t room) {
	char wanted[MOST_UNITS + 2];
	snprintf(wanted, sizeof wanted, " %s ", zone);
	const char *found = strstr(zone_names, wanted);
	if (found != 0) {
		/* An entry has both names before a `=`. */
		while (found > zone_names && *found != '|') found--;
		found++;
		if (is_summer) found += strcspn(found, "/") + 1;
		snprintf(name, room, "%.*s", (int)strcspn(found, "/="), found);
		if (*name != 0) return;
	}
	double size = offset < 0 ? -offset : offset;
	int minutes = (int)size;
	int seconds = (int)((size - minutes) * 60 + 0.5);
	int count = snprintf(name, room, offset == 0 ? "GMT" : "GMT%c%02d:%02d",
	                     offset < 0 ? '-' : '+', minutes / 60, minutes % 60);
	if (seconds > 0 && count > 0 && (size_t)count < room) {
		snprintf(name + count, room - (size_t)count, ":%02d", seconds);
	}
}

#ifdef _WIN32

double host_host_zoneUnit(double time, double index) {
	char name[MOST_UNITS];
	if (!(time - time == 0)) return 0;
	double offset = host_host_zoneOffset(time);
	name_zone(offset == 0 ? "UTC" : "", offset, 0, name, sizeof name);
	return unit_at(name, index);
}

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

/* The time V8 names the zone at for one before 1970 or after 2038: the same day
   of a year near 2008 that starts on the same day of the week. */
static double usual_time(double time) {
	struct tm date;
	time_t seconds = (time_t)floor(time / 1000.0);
	if ((time >= 0 && time <= 2147483647000.0) || gmtime_r(&seconds, &date) == 0) {
		return time;
	}
	long long year = (long long)date.tm_year + 1900;
	int is_leap = (year % 4 == 0 && year % 100 != 0) || year % 400 == 0;
	int week_day = (int)(((days_until(year, 0, 1) + 4) % 7 + 7) % 7);
	int recent = (is_leap ? 1956 : 1967) + week_day * 12 % 28;
	long long days = days_until(2008 + (recent + 3 * 28 - 2008) % 28,
	                            date.tm_mon, date.tm_mday);
	return (double)days * 86400000.0 + (time - floor(time / 86400000.0) * 86400000.0);
}

/* A unit of what the zone clocks here show is called then, `0` past its end. */
double host_host_zoneUnit(double time, double index) {
	static char name[MOST_UNITS];
	if (!(time - time == 0)) return 0;
	if (index == 0) {
		char local[MOST_UNITS];
		find_local(local);
		const struct zone *zone = find_zone(local);
		time = usual_time(time);
		double offset = host_host_zoneOffset(time);
		struct tm shown;
		time_t seconds;
		int is_summer = local_at(time, &shown, &seconds) && shown.tm_isdst > 0;
		const char *own = zone->is_known ? zone->primary : local;
		/* Whose winter is the exception, for some databases. */
		if (strcmp(own, "Europe/Dublin") == 0) is_summer = offset > 0;
		name_zone(own, offset, is_summer, name, sizeof name);
	}
	return unit_at(name, index);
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
