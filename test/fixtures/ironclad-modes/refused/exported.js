"use strict";

// Reading the state itself is refused, as is a second copy of it.

const { texts } = require("../files/state");

exports.run = () => texts.length;
