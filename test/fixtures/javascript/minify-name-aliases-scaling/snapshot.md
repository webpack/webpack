## tokenizes: tokens

```
length 868, sha256 e8b8567a9fb88549
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,26] ([26,27] name[27,32] )[32,33] {[34,35] name[36,39] .[39,40] name[40,44] ([44,45] name[45,50] )[50,51] ;[51,52] }[53,54]
…
[182,183] )[183,184] ;[184,185] name[186,193] .[193,194] name[194,197] ([197,198] name[198,201] .[201,202] name[202,206] ([206,207] string[207,210|208,209]="," )[210,211] )[211,212] ;[212,213] end=213
```

## parses: tree

```
length 2583, sha256 d727f95b8a244b54
Program[0,213] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  
…
        callee: MemberExpression[198,206]
          object: Identifier[198,201] name="log"
          property: Identifier[202,206] name="join"
        arguments: Literal[207,210] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
var log = [];
function use(value) {
  log.push(value);
}
function run(value) {
  var alias0 = value;
  use(alias0);
  var alias1 = value;
  use(alias1);
  var alias2 = value;
  use(alias2);
}
run(1);
console.log(log.join(","));
```

## prints {"mode":"minify"}: code

```
var log=[];function use(value){log.push(value)}function run(value){var alias0=value;use(alias0);var alias1=value;use(alias1);var alias2=value;use(alias2)}run(1);console.log(log.join(","));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function use(value){log.push(value)}function run(value){use(value),use(value),use(value)}run(1),console.log(log.join(","));
```

## prints {"mode":"copy"}: code

```
var log = [];
function use(value) { log.push(value); }
function run(value) { var alias0 = value; use(alias0);
var alias1 = value; use(alias1);
var alias2 = value; use(alias2); }
run(1);
console.log(log.join(","));
```
