## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] var[14,17] name[18,19] =[19,20] num[20,21] ;[21,22] function[23,31] name[32,33] ([33,34] )[34,35] {[35,36] name[36,43] .[43,44] name[44,47] ([47,48] string[48,51|49,50]="g" )[51,52] ;[52,53] return[53,59] num[60,61] }[61,62] function[63,71] name[72,73] ([73,74] )[74,75] {[75,76] name[76,83] .[83,84] name[84,87] ([87,88] string[88,91|89,90]="h" )[91,92] ;[92,93] return[93,99] num[100,101] }[101,102] end=103
```

## parses: tree

```
Program[0,103] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: VariableDeclaration[14,22] kind="var"
    declarations: VariableDeclarator[18,21]
      id: Identifier[18,19] name="x"
      init: Literal[20,21] value=1 raw="1"
  body[2]: FunctionDeclaration[23,62]
    id: Identifier[32,33] name="g"
    body: BlockStatement[35,62]
      body[0]: ExpressionStatement[36,53]
        expression: CallExpression[36,52]
          callee: MemberExpression[36,47]
            object: Identifier[36,43] name="console"
            property: Identifier[44,47] name="log"
          arguments: Literal[48,51] value="g" raw="\"g\""
      body[1]: ReturnStatement[53,61]
        argument: Literal[60,61] value=7 raw="7"
  body[3]: FunctionDeclaration[63,102]
    id: Identifier[72,73] name="h"
    body: BlockStatement[75,102]
      body[0]: ExpressionStatement[76,93]
        expression: CallExpression[76,92]
          callee: MemberExpression[76,87]
            object: Identifier[76,83] name="console"
            property: Identifier[84,87] name="log"
          arguments: Literal[88,91] value="h" raw="\"h\""
      body[1]: ReturnStatement[93,101]
        argument: Literal[100,101] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
"use strict";
var x = 1;
function g() {
  console.log("g");
  return 7;
}
function h() {
  console.log("h");
  return 0;
}
```

## prints {"mode":"minify"}: code

```
"use strict";var x=1;function g(){console.log("g");return 7}function h(){console.log("h");return 0}
```

## prints {"mode":"copy"}: code

```
"use strict";
var x=1;
function g(){console.log("g");return 7}
function h(){console.log("h");return 0}

```
