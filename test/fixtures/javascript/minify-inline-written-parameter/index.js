var log = [];
function dead(x) {
	(function (a) {
		if (a == null) a = 1;
		log.push(a);
	})(x);
}
function readAfter(x) {
	(function (a) {
		if (a == null) a = 1;
		log.push(a);
	})(x);
	log.push(x);
}
function inLoop(x) {
	for (var i = 0; i < 2; i++) {
		(function (a) {
			if (a == null) a = 1;
			log.push(a);
		})(x);
	}
}
function closure(x) {
	(function (a) {
		if (a == null) a = 1;
		log.push(a);
	})(x);
	return function () {
		return x;
	};
}
function mapped(x) {
	(function (a) {
		if (a == null) a = 1;
		log.push(a);
	})(x);
	log.push(arguments[0]);
}
function outer(x) {
	return function (e) {
		e.done ||
			(function (a, b) {
				b = b || 1;
				log.push(a.id, b);
			})(e, x);
	};
}
function local(e) {
	var x = e.x;
	e.done ||
		(function (a, b) {
			b = b || 1;
			log.push(a.id, b);
		})(e, x);
}
dead();
dead(5);
readAfter();
inLoop();
log.push(closure()());
mapped();
var handler = outer();
handler({ id: "a" });
handler({ id: "b" });
local({ id: "c" });
local({ id: "d", x: 2 });
local({ id: "e", done: true });
var link = (function () {
	function clicked(e, href, scroll) {
		if (e.prevented) return;
		scroll = scroll || href.length;
		e.go(href, scroll);
	}
	function stepped(e, href, shadowed) {
		if (e.prevented) return;
		shadowed = shadowed || href.length;
		e.go(href, shadowed);
	}
	function linked(e, href, scroll) {
		var name = e.tag;
		if (name === "A" && !e.local) {
			return;
		}
		e.prevent && e.prevent();
		if (scroll == null && href.indexOf("#") >= 0) {
			scroll = false;
		}
		e.go(href, scroll);
	}
	function make(href, scroll) {
		return {
			click: function (e) {
				if (!e.done) {
					clicked(e, href, scroll);
				}
			},
			link: function (e) {
				if (!e.done) {
					linked(e, href, scroll);
				}
			},
			each: function (e) {
				"use strict";
				for (var i = 0; i < 2; i++) stepped(e, href, scroll);
				return typeof shadowed;
			}
		};
	}
	return make;
})();
var go = {
	go: function (href, scroll) {
		log.push(href + scroll);
	}
};
var made = link("ab");
made.click(go);
made.click(go);
made.click({ done: true });
made.click({ prevented: true });
log.push(made.each(go));
link("c", 7).click(go);
var hashed = link("#h");
hashed.link(go);
hashed.link({ tag: "A", go: go.go });
hashed.link({ tag: "A", local: true, go: go.go });
link("d").link(go);
console.log(log.join());
