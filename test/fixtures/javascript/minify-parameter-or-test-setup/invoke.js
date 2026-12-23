for (var method of [startOf, endOf]) {
 for (var units of [void 0, "ms", "HOUR", "year", "quarter", "month", "week", "isoWeek", "day", "minute", "second", "unknown"]) {
  for (var valid of [true, false]) {
   active = { method: method };
   var value = momentValue(valid);
   events.push(["result", method.call(value, units) === value, value._d.valueOf()]);
  }
 }
}
console.log(JSON.stringify(events));
