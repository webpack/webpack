## tokenizes: tokens

```
length 1571, sha256 a1d4f0790bf6195b
var[0,3] name[4,11] =[12,13] {[14,15] }[15,16] ;[16,17] function[18,26] name[27,33] ([33,34] name[34,40] ,[40,41] name[42,49] )[49,50] {[51,52] for[54,57] ([58,59] var[59,62] name[63,66] in[67,69] nam
…
urn[366,372] name[373,380] [[380,381] name[381,384] ][384,385] ;[385,386] }[387,388] )[388,389] .[389,390] name[390,394] ([394,395] string[395,398|396,397]="," )[398,399] )[399,400] ;[400,401] end=401
```

## parses: tree

```
length 4566, sha256 5cdc6dd52f500912
Program[0,401] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="var"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,11] name="exports"
      init: ObjectExpression[14,
…
ifier[373,380] name="exports"
                    property: Identifier[381,384] name="key"
          property: Identifier[390,394] name="join"
        arguments: Literal[395,398] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
length 477, sha256 c6566b6eafeaba0a
var exports = {};
function define(target, getters) {
  for (var key in getters) Object.defineProperty(
    target,
    key,
    { enumerable: true, get: getters[key] }
  );
}
(
  function () {
    var
…
    name0: () => value0,
      name1: () => value1,
      name2: () => value2,
    });
  }
)();
console.log(
  Object.keys(exports).map(function (key) {
    return exports[key];
  })
    .join(",")
);
```

## prints {"mode":"minify"}: code

```
var exports={};function define(target,getters){for(var key in getters)Object.defineProperty(target,key,{enumerable:true,get:getters[key]})}(function(){var value0=0;var value1=1;var value2=2;define(exports,{name0:()=>value0,name1:()=>value1,name2:()=>value2})})();console.log(Object.keys(exports).map(function(key){return exports[key]}).join(","));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var exports={};function define(target,getters){for(var key in getters)Object.defineProperty(target,key,{enumerable:!0,get:getters[key]})}define(exports,{name0:()=>0,name1:()=>1,name2:()=>2}),console.log(Object.keys(exports).map(function(key){return exports[key]}).join(","));
```

## prints {"mode":"copy"}: code

```
length 401, sha256 f614fc6ddc8c6946
var exports = {};
function define(target, getters) {
	for (var key in getters) Object.defineProperty(target, key, { enumerable: true, get: getters[key] });
}
(function () {
var value0 = 0;
var value1 
…
 1;
var value2 = 2;
define(exports, {
name0: () => value0,
name1: () => value1,
name2: () => value2,
});
})();
console.log(Object.keys(exports).map(function (key) { return exports[key]; }).join(","));
```
