"use strict";

require("./helpers/warmup-webpack");

const { describeCases } = require("./templates/LeakConfigCases");

describeCases({ name: "LeakConfigCases" });
