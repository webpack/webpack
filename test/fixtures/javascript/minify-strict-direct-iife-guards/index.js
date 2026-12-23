var saved;console.log((function f(){"use strict";saved=f;return this===void 0})(),saved.call({}));
var saved;console.log((function f(){"use strict";saved=eval("f");return this===void 0})(),saved.call({}));
var saved;console.log((function(){"use strict";saved=()=>this;return eval("this")===this})(),saved.call({})===void 0);
console.log((function(){"use strict";var object={m:function(){return this}};return object.m()===object})());
console.log((function(){return this===void 0})());
console.log((function(){"use strict";return this===void 0}).call({}));
console.log((function(value){"use strict";return this===void 0})(1));
(function(){
  "use strict";
  var events = [];
  var value = { valueOf: function(){ events.push("valueOf"); return 1; } };
  console.log(this < value, this <= value, value > this, value >= this, events.join(","));
})();
try {
  (function(){ "use strict"; return [class extends this {}]; })();
} catch (error) { console.log(error.name); }
