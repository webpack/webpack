// a weak reference loads nothing, so it is not the first request of the root
require.resolveWeak("./roots-d.css");
require("./roots-a.css");
require("./roots-d.css");
require("./roots-c.css");
