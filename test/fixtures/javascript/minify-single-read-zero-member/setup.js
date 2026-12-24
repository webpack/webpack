var events = [];
var self = { webpackChunk_N_E: [] };
Object.defineProperty(Number.prototype, "default", {
 configurable: true,
 get: function() {
  events.push(["receiver", Number(this)]);
  return { useRef: function() { events.push("useRef"); return { current: { control: {} } }; } };
 }
});
