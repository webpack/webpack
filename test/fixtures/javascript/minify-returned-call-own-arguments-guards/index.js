(function() {
  var events = [], saved = Object.getOwnPropertyDescriptor(Array.prototype, 'concat');
  Object.defineProperty(Array.prototype, 'concat', { configurable: true, get: function() { events.push('get'); return function(tags) { events.push('call:' + tags.length); return this[1]; }; } });
  function describe(option) { return [null, option.label].concat(option.tags); }
  var result = describe({ label: 'test', tags: [] });
  Object.defineProperty(Array.prototype, 'concat', saved);
  console.log(result, events.join(','));
})();
function compare(a, b, label) { return a === b && label; }
function repeat(option) { return compare(option.tags, option.tags, option.label); }
console.log(repeat({ tags: [], label: 'same' }));
(function() {
  var events = [];
  Object.defineProperty(Object.prototype, 'tags', { configurable: true, get: function() { events.push('inherited'); return []; } });
  function describe(option) { return [null, option.label].concat(option.tags); }
  var result = describe({ get label() { events.push('own-getter'); return 'test'; } });
  delete Object.prototype.tags;
  console.log(result.join(','), events.join(','));
})();
function receiver(option) { return option.method(); }
console.log(receiver({ label: 'receiver', method: function() { return this.label; } }));
