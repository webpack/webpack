var events = [];
var active;
function observedArgument() {
 try { return active.method.arguments[0]; } catch (error) { return error.name; }
}
function normalizeUnits(units) {
 events.push(["normalize", units, observedArgument()]);
 return units === "ms" ? "millisecond" : units === "HOUR" ? "hour" : units;
}
var hooks = { updateOffset: function(value, keepTime) { events.push(["offset", value._d.valueOf(), keepTime, observedArgument()]); } };
function momentValue(valid) {
 return {
  _isUTC: true,
  _d: new Date("2024-06-15T13:47:26.500Z"),
  isValid: function() { events.push(["valid", observedArgument()]); return valid; },
  year: function() { return this._d.getUTCFullYear(); },
  month: function() { return this._d.getUTCMonth(); },
  date: function() { return this._d.getUTCDate(); },
  weekday: function() { return this._d.getUTCDay(); },
  isoWeekday: function() { return this._d.getUTCDay() || 7; },
  utcOffset: function() { return 0; }
 };
}
