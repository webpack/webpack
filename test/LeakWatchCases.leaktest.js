"use strict";

require("./helpers/warmup-webpack");

const { describeCases } = require("./templates/LeakWatchCases");

describeCases({ name: "LeakWatchCases" });
