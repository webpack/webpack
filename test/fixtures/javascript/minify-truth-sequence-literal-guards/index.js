// if-sequence-truth-only
(function () {
var seen=[];if((seen.push("false"),false))seen.push("bad");if((seen.push("true"),true))seen.push("body");console.log(JSON.stringify(seen));
})();

// do-while-sequence-test
(function () {
var seen=[];do{seen.push("body")}while((seen.push("test"),false));console.log(JSON.stringify(seen));
})();

// prefix-throws-finally
(function () {
var seen=[];function fail(){throw Error("stop")}try{if((seen.push("prefix"),fail(),false))seen.push("bad")}catch(error){seen.push(error.message)}finally{seen.push("finally")}console.log(JSON.stringify(seen));
})();

// observed-nullish-false
(function () {
var seen=[];function fallback(){seen.push("bad");return 9}var left=(seen.push("left"),false)??fallback(),right=null??(seen.push("right"),false);console.log(JSON.stringify([typeof left,left===false,typeof right,right===false,seen]));
})();

// class-computed-boolean-keys
(function () {
var seen=[];class C{[(seen.push("method"),false)](){}static[(seen.push("field"),true)]=7}console.log(JSON.stringify([Object.getOwnPropertyNames(C.prototype),C.true,seen]));
})();

// relational-valueof-observes-boolean
(function () {
var seen=[],value;var other={valueOf(){seen.push(value===false?"boolean":"changed");return 1}};var comparison=(value=(seen.push("left"),false))<other;console.log(JSON.stringify([comparison,typeof value,value===false,seen]));
})();

// function-return-truth-and-value
(function () {
var seen=[];if((function(){return seen.push("truth-call"),false})())seen.push("bad");var value=(function(){return seen.push("value-call"),false})();console.log(JSON.stringify([typeof value,value===false,seen]));
})();

// assignment-logical-value-comments
(function () {
var seen=[],value;if(value=(seen.push("assignment"),false))seen.push("bad");var result=(seen.push("logical"),true)||9;/*! retained test */if((seen.push("comment"),/*! retained false */false))seen.push("bad");console.log(JSON.stringify([typeof value,value===false,typeof result,result===true,seen]));
})();
