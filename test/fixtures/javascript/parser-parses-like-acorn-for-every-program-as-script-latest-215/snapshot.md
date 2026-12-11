## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] function[14,22] name[23,24] ([24,25] name[25,26] =[27,28] num[29,30] )[30,31] {[32,33] }[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="'use strict'"
  body[1]: FunctionDeclaration[14,34]
    id: Identifier[23,24] name="f"
    params: AssignmentPattern[25,30]
      left: Identifier[25,26] name="a"
      right: Literal[29,30] value=1 raw="1"
    body: BlockStatement[32,34]
```

## prints {"mode":"beautify"}: code

```
"use strict";
function f(a = 1) {}
```

## prints {"mode":"minify"}: code

```
"use strict";function f(a=1){}
```

## prints {"mode":"copy"}: code

```
'use strict'; function f(a = 1) {}
```
