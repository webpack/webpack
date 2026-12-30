/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `fs.constants`: what files are opened with is numbered by each system.
 */

const { PLATFORM, askList } = require("./system");

const [platform, arch] = askList(PLATFORM, "");
const isArm = arch === "arm64" || arch === "arm";

const FLAGS = {
	linux: {
		O_CREAT: 64,
		O_EXCL: 128,
		UV_FS_O_FILEMAP: 0,
		O_NOCTTY: 256,
		O_TRUNC: 512,
		O_APPEND: 1024,
		O_DIRECTORY: isArm ? 16384 : 65536,
		O_NOATIME: 262144,
		O_NOFOLLOW: isArm ? 32768 : 131072,
		O_SYNC: 1052672,
		O_DSYNC: 4096,
		O_DIRECT: isArm ? 65536 : 16384,
		O_NONBLOCK: 2048
	},
	darwin: {
		O_CREAT: 512,
		O_EXCL: 2048,
		UV_FS_O_FILEMAP: 0,
		O_NOCTTY: 131072,
		O_TRUNC: 1024,
		O_APPEND: 8,
		O_DIRECTORY: 1048576,
		O_NOFOLLOW: 256,
		O_SYNC: 128,
		O_DSYNC: 4194304,
		O_SYMLINK: 2097152,
		O_NONBLOCK: 4
	},
	win32: {
		O_CREAT: 256,
		O_EXCL: 1024,
		UV_FS_O_FILEMAP: 536870912,
		O_TRUNC: 512,
		O_APPEND: 8
	}
};

module.exports = {
	UV_FS_SYMLINK_DIR: 1,
	UV_FS_SYMLINK_JUNCTION: 2,
	O_RDONLY: 0,
	O_WRONLY: 1,
	O_RDWR: 2,
	UV_DIRENT_UNKNOWN: 0,
	UV_DIRENT_FILE: 1,
	UV_DIRENT_DIR: 2,
	UV_DIRENT_LINK: 3,
	UV_DIRENT_FIFO: 4,
	UV_DIRENT_SOCKET: 5,
	UV_DIRENT_CHAR: 6,
	UV_DIRENT_BLOCK: 7,
	S_IFMT: 61440,
	S_IFREG: 32768,
	S_IFDIR: 16384,
	S_IFCHR: 8192,
	S_IFBLK: 24576,
	S_IFIFO: 4096,
	S_IFLNK: 40960,
	S_IFSOCK: 49152,
	...(FLAGS[platform] || FLAGS.linux),
	S_IRWXU: 448,
	S_IRUSR: 256,
	S_IWUSR: 128,
	S_IXUSR: 64,
	S_IRWXG: 56,
	S_IRGRP: 32,
	S_IWGRP: 16,
	S_IXGRP: 8,
	S_IRWXO: 7,
	S_IROTH: 4,
	S_IWOTH: 2,
	S_IXOTH: 1,
	F_OK: 0,
	R_OK: 4,
	W_OK: 2,
	X_OK: 1,
	UV_FS_COPYFILE_EXCL: 1,
	COPYFILE_EXCL: 1,
	UV_FS_COPYFILE_FICLONE: 2,
	COPYFILE_FICLONE: 2,
	UV_FS_COPYFILE_FICLONE_FORCE: 4,
	COPYFILE_FICLONE_FORCE: 4
};
