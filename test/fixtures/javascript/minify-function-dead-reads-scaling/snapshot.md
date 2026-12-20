## tokenizes: tokens

```
length 1253, sha256 5169b6954f94f7f5
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,26] ([26,27] name[27,32] )[32,33] {[34,35] name[36,39] .[39,40] name[40,44] ([44,45] name[45,50] )[50,51] ;[51,52] }[53,54]
…
[275,276] )[276,277] ;[277,278] name[279,286] .[286,287] name[287,290] ([290,291] name[291,294] .[294,295] name[295,299] ([299,300] string[300,303|301,302]="," )[303,304] )[304,305] ;[305,306] end=306
```

## parses: tree

```
length 3295, sha256 608643c7c8ecbe6d
Program[0,306] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  
…
        callee: MemberExpression[291,299]
          object: Identifier[291,294] name="log"
          property: Identifier[295,299] name="join"
        arguments: Literal[300,303] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
var log = [];
function use(value) {
  log.push(value);
}
function run() {
  function read0() {
    return 0;
  }
  var unused0 = read0;
  use(read0());
  function read1() {
    return 1;
  }
  var unused1 = read1;
  use(read1());
  function read2() {
    return 2;
  }
  var unused2 = read2;
  use(read2());
}
run();
console.log(log.join(","));
```

## prints {"mode":"minify"}: code

```
var log=[];function use(value){log.push(value)}function run(){function read0(){return 0}var unused0=read0;use(read0());function read1(){return 1}var unused1=read1;use(read1());function read2(){return 2}var unused2=read2;use(read2())}run();console.log(log.join(","));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function use(value){log.push(value)}function run(){use(0),use(1),use(2)}run(),console.log(log.join(","));
```

## prints {"mode":"copy"}: code

```
var log = [];
function use(value) { log.push(value); }
function run() { function read0() { return 0; } var unused0 = read0; use(read0());
function read1() { return 1; } var unused1 = read1; use(read1());
function read2() { return 2; } var unused2 = read2; use(read2()); }
run();
console.log(log.join(","));
```
