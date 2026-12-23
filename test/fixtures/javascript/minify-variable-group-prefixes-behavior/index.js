var events = [];
var objectOne = { valueOf: function () { events.push("one"); return 1; } };
var objectTwo = { valueOf: function () { events.push("two"); return 2; } };
var resultOne = objectOne <= objectTwo;
var resultTwo = objectOne < objectTwo;
var resultThree = objectOne >= objectTwo;
var resultFour = objectOne > objectTwo;
var finished = console.log(events.join(","), resultOne, resultTwo, resultThree, resultFour);
