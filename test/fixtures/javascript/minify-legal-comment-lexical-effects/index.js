"use strict";
var events = [];
//! A
const a = (events.push("a"), 2);
//! B
const b = (events.push("b"), a + 3);
//! C
const c = (events.push("c"), b + 4);
console.log(events.join(","), a, b, c);
