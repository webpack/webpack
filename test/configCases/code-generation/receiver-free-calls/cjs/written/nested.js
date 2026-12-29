import { cjsWrittenNested } from "./nested-impl";

// read here first, so the write below reaches `./nested-forward` late
void require("./nested-forward").cjsWrittenNested;

require("./nested-writer")(function receiver() {
	"use strict";
	return this === undefined ? "bare" : "receiver";
});

export const nestedCall = () => cjsWrittenNested();
