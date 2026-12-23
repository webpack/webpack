var capturedRequire;
var __webpack_module_cache__=Object.create(null);
Object.defineProperty(Object.prototype,"webpack/container/entry/specific_page",{configurable:true,value:function(module,exports,require){
 capturedRequire=require;
 console.log(require.name,require.length,typeof require.prototype);
 exports.result="entry";
}});
Object.defineProperty(Object.prototype,"again",{configurable:true,value:function(module,exports,require){
 console.log("same",require===capturedRequire);exports.result="again";
}});
