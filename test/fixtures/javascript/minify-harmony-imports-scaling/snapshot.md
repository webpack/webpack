## tokenizes: tokens

```
length 1748, sha256 0b82b0fd545f2c4c
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,30] )[30,31] {[32,33] return[34,40] {[41,42] name[43,45] :[45,46] name[47,49] }[50,51] ;[51,52] }[53,5
…
[413,414] )[414,415] ;[415,416] name[417,424] .[424,425] name[425,428] ([428,429] name[429,432] .[432,433] name[433,437] ([437,438] string[438,441|439,440]="," )[441,442] )[442,443] ;[443,444] end=444
```

## parses: tree

```
length 5317, sha256 5a69189ee7a36033
Program[0,444] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  
…
        callee: MemberExpression[429,437]
          object: Identifier[429,432] name="log"
          property: Identifier[433,437] name="join"
        arguments: Literal[438,441] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
length 496, sha256 66775770bf19926f
var log = [];
function load(id) {
  return { id: id };
}
load.n = function (module) {
  return function () {
    return module.id;
  };
};
(
  function () {
    var module0 = load(0);
    var module0D
…
ule1Default = load.n(module1);
    log.push(module1Default());
    var module2 = load(2);
    var module2Default = load.n(module2);
    log.push(module2Default());
  }
)();
console.log(log.join(","));
```

## prints {"mode":"minify"}: code

```
var log=[];function load(id){return{id:id}}load.n=function(module){return function(){return module.id}};(function(){var module0=load(0);var module0Default=load.n(module0);log.push(module0Default());var module1=load(1);var module1Default=load.n(module1);log.push(module1Default());var module2=load(2);var module2Default=load.n(module2);log.push(module2Default())})();console.log(log.join(","));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function load(id){return{id:id}}load.n=function(module){return function(){return module.id}},function(){var module0=load(0),module0Default=load.n(module0);log.push(module0Default());var module1=load(1),module1Default=load.n(module1);log.push(module1Default());var module2=load(2),module2Default=load.n(module2);log.push(module2Default())}(),console.log(log.join(","));
```

## prints {"mode":"copy"}: code

```
length 444, sha256 1f48a648cdff29b2
var log = [];
function load(id) { return { id: id }; }
load.n = function (module) { return function () { return module.id; }; };
(function () { var module0 = load(0); var module0Default = load.n(modul
…
 = load(1); var module1Default = load.n(module1); log.push(module1Default());
var module2 = load(2); var module2Default = load.n(module2); log.push(module2Default()); })();
console.log(log.join(","));
```
