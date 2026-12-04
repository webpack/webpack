"use strict";

const { Volume, createFsFromVolume } = require("memfs");
const ContextModuleFactory = require("../../lib/context/ContextModuleFactory");
const ResolverFactory = require("../../lib/resolve/ResolverFactory");

/** @import { InputFileSystem, IStats, ReaddirStringCallback } from "../../lib/fs/fs" */
/** @import { ContextModuleOptions } from "../../lib/context/ContextModule" */
/** @typedef {(err: NodeJS.ErrnoException | null, result?: IStats | null) => void} StatCallback */
/** @typedef {(err: NodeJS.ErrnoException | null, result?: string) => void} RealpathCallback */

describe("ContextModuleFactory", () => {
	describe("resolveDependencies", () => {
		/** @type {ContextModuleFactory} */
		let factory;
		/** @type {InputFileSystem} */
		let memfs;

		beforeEach(() => {
			factory = new ContextModuleFactory(new ResolverFactory());
			memfs = /** @type {InputFileSystem} */ (createFsFromVolume(new Volume()));
		});

		it("should not report an error when ENOENT errors happen", (done) => {
			memfs.readdir = /** @type {InputFileSystem["readdir"]} */ (
				/**
				 * @param {string} _dir directory path
				 * @param {ReaddirStringCallback} callback node callback
				 * @returns {void}
				 */
				(_dir, callback) => {
					setTimeout(() => callback(null, ["/file"]));
				}
			);
			memfs.stat = /** @type {InputFileSystem["stat"]} */ (
				/**
				 * @param {string} _file file path
				 * @param {StatCallback} callback node callback
				 * @returns {void}
				 */
				(_file, callback) => {
					const err = /** @type {NodeJS.ErrnoException} */ (
						new Error("fake ENOENT error")
					);
					err.code = "ENOENT";
					setTimeout(() => callback(err, null));
				}
			);
			factory.resolveDependencies(
				memfs,
				/** @type {ContextModuleOptions} */ ({
					resource: "/",
					recursive: true,
					regExp: /.*/
				}),
				(err, res) => {
					expect(err).toBeFalsy();
					expect(Array.isArray(res)).toBe(true);
					expect(res).toHaveLength(0);
					done();
				}
			);
		});

		it("should report an error when non-ENOENT errors happen", (done) => {
			memfs.readdir = /** @type {InputFileSystem["readdir"]} */ (
				/**
				 * @param {string} _dir directory path
				 * @param {ReaddirStringCallback} callback node callback
				 * @returns {void}
				 */
				(_dir, callback) => {
					setTimeout(() => callback(null, ["/file"]));
				}
			);
			memfs.stat = /** @type {InputFileSystem["stat"]} */ (
				/**
				 * @param {string} _file file path
				 * @param {StatCallback} callback node callback
				 * @returns {void}
				 */
				(_file, callback) => {
					const err = /** @type {NodeJS.ErrnoException} */ (
						new Error("fake EACCES error")
					);
					err.code = "EACCES";
					setTimeout(() => callback(err, null));
				}
			);
			factory.resolveDependencies(
				memfs,
				/** @type {ContextModuleOptions} */ ({
					resource: "/",
					recursive: true,
					regExp: /.*/
				}),
				(err, res) => {
					expect(err).toBeInstanceOf(Error);
					expect(res).toBeFalsy();
					done();
				}
			);
		});

		it("should return callback with [] if circular symlinks exist", (done) => {
			let statDirStatus = 0;
			memfs.readdir = /** @type {InputFileSystem["readdir"]} */ (
				/**
				 * @param {string} _dir directory path
				 * @param {ReaddirStringCallback} callback node callback
				 * @returns {void}
				 */
				(_dir, callback) => {
					statDirStatus++;
					setTimeout(() => callback(null, ["/A"]));
				}
			);
			memfs.stat = /** @type {InputFileSystem["stat"]} */ (
				/**
				 * @param {string} _file file path
				 * @param {StatCallback} callback node callback
				 * @returns {void}
				 */
				(_file, callback) => {
					const resolvedValue = {
						isDirectory: () => statDirStatus === 1,
						isFile: () => statDirStatus !== 1
					};
					setTimeout(() =>
						callback(null, /** @type {IStats} */ (resolvedValue))
					);
				}
			);
			memfs.realpath = /** @type {InputFileSystem["realpath"]} */ (
				/**
				 * @param {string} dir directory path
				 * @param {RealpathCallback} callback node callback
				 * @returns {void}
				 */
				(dir, callback) => {
					const realPath = dir.split("/");
					setTimeout(() => callback(null, realPath[realPath.length - 1]));
				}
			);
			factory.resolveDependencies(
				memfs,
				/** @type {ContextModuleOptions} */ ({
					resource: "/A",
					recursive: true,
					regExp: /.*/
				}),
				(err, res) => {
					expect(res).toStrictEqual([]);
					done();
				}
			);
		});

		it("should not return callback with [] if there are no circular symlinks", (done) => {
			let statDirStatus = 0;
			memfs.readdir = /** @type {InputFileSystem["readdir"]} */ (
				/**
				 * @param {string} _dir directory path
				 * @param {ReaddirStringCallback} callback node callback
				 * @returns {void}
				 */
				(_dir, callback) => {
					statDirStatus++;
					setTimeout(() => callback(null, ["/B"]));
				}
			);
			memfs.stat = /** @type {InputFileSystem["stat"]} */ (
				/**
				 * @param {string} _file file path
				 * @param {StatCallback} callback node callback
				 * @returns {void}
				 */
				(_file, callback) => {
					const resolvedValue = {
						isDirectory: () => statDirStatus === 1,
						isFile: () => statDirStatus !== 1
					};
					setTimeout(() =>
						callback(null, /** @type {IStats} */ (resolvedValue))
					);
				}
			);
			memfs.realpath = /** @type {InputFileSystem["realpath"]} */ (
				/**
				 * @param {string} dir directory path
				 * @param {RealpathCallback} callback node callback
				 * @returns {void}
				 */
				(dir, callback) => {
					const realPath = dir.split("/");
					setTimeout(() => callback(null, realPath[realPath.length - 1]));
				}
			);
			factory.resolveDependencies(
				memfs,
				/** @type {ContextModuleOptions} */ ({
					resource: "/A",
					recursive: true,
					regExp: /.*/
				}),
				(err, res) => {
					expect(res).not.toStrictEqual([]);
					expect(Array.isArray(res)).toBe(true);
					expect(res).toHaveLength(1);
					done();
				}
			);
		});

		it("lists every path through symlinks to one directory with one file system call per real path", (done) => {
			const depth = 10;
			const volume = createFsFromVolume(new Volume());
			volume.mkdirSync(`/levels/l${depth}`, { recursive: true });
			volume.writeFileSync(`/levels/l${depth}/f.js`, "");
			volume.mkdirSync("/x");
			for (let i = 0; i < depth; i++) {
				const dir = i === 0 ? "/x" : `/levels/l${i}`;
				volume.mkdirSync(dir, { recursive: true });
				for (const link of ["a", "b"]) {
					volume.symlinkSync(`/levels/l${i + 1}`, `${dir}/${link}`);
				}
			}
			const fs = /** @type {InputFileSystem} */ (volume);
			const readdir = jest.spyOn(fs, "readdir");
			const stat = jest.spyOn(fs, "stat");
			const realpath = jest.spyOn(fs, "realpath");
			factory.resolveDependencies(
				fs,
				/** @type {ContextModuleOptions} */ ({
					resource: "/x",
					recursive: true,
					regExp: /\.js$/
				}),
				(err, res) => {
					if (err) return done(err);
					const requests =
						/** @type {import("../../lib/dependencies/context/ContextElementDependency")[]} */ (
							res
						).map((dep) => dep.userRequest);
					expect(new Set(requests).size).toBe(2 ** depth);
					expect(requests).toContain(`./${"a/".repeat(depth)}f.js`);
					expect(requests).toContain(`./${"b/".repeat(depth)}f.js`);
					expect(readdir).toHaveBeenCalledTimes(depth + 1);
					expect(stat.mock.calls.length).toBeLessThanOrEqual(3 * depth);
					expect(realpath.mock.calls.length).toBeLessThanOrEqual(3 * depth);
					done();
				}
			);
		});
	});
});
