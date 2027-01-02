import * as passed from "../strict/passed.mjs";
import { Outer } from "../strict/classes.mjs";

/** @import { i32, Borrowed } from "../../../../tooling/ironclad/ironclad" */

/**
 * @param {Borrowed<Outer>} one an instance
 * @returns {i32} what it holds
 */
const read = (one) => one.n;

/**
 * @returns {i32} what two hold, one made by the name another file passes on
 */
const sum = () => read(new passed.Small(5)) + read(new Outer(2));

export const run = () => [sum()].map((value) => value + 1);
