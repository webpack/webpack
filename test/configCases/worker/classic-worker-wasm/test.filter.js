"use strict";

const supportsResponse = require("../../../helpers/supportsResponse");
const supportsWorker = require("../../../helpers/supportsWorker");

module.exports = () => supportsWorker() && supportsResponse();
