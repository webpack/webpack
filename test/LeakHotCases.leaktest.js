"use strict";

require("./helpers/warmup-webpack");

const { describeCases } = require("./templates/LeakHotCases");

describeCases({ name: "LeakHotCases" });
