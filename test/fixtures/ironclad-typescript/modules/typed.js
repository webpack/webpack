"use strict";

/** @import { Size, Width } from "./files/folder" */
const { which } = require("./files/both");
const { folder } = require("./files/folder");

/**
 * @param {Size} size a size
 * @returns {Width} its width
 */
const width = (size) => size.width * which() + folder();

module.exports = { width };
