import { run } from "./run.js";

it("should report the error of an entry in a cycle", () => {
	expect(run("entry")).toEqual(["unhandled: error in entry"]);
});

it("should report the error of an entry importing itself", () => {
	expect(run("self-import")).toEqual(["unhandled: error in self-import"]);
});

it("should report the error of another member of the entry's cycle once", () => {
	expect(run("member")).toEqual(["unhandled: error in member-throws"]);
});

it("should report the error of a cycle outside of the entry once", () => {
	expect(run("outside")).toEqual(["unhandled: error in entry"]);
});

it("should not report an error the importer of a cycle handles", () => {
	expect(run("dynamic-import")).toEqual(["caught: error in entry"]);
});

it("should report the error of a cycle a provided import closes", () => {
	expect(run("provided")).toEqual(["unhandled: error in provided-peer"]);
});
