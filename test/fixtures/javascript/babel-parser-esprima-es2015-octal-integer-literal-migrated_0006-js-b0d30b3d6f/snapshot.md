## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] string[17,29|18,28]="use strict" ;[29,30] num[31,34]=0 ;[34,35] }[36,37] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: FunctionDeclaration[0,37]
    id: Identifier[9,13] name="test"
    body: BlockStatement[16,37]
      body[0]: ExpressionStatement[17,30] directive="use strict"
        expression: Literal[17,29] value="use strict" raw="'use strict'"
      body[1]: ExpressionStatement[31,35]
        expression: Literal[31,34] value=0 raw="0O0"
```

## prints {"mode":"beautify"}: code

```
function test() {
  "use strict";
  0;
}
```

## prints {"mode":"minify"}: code

```
function test(){"use strict";0}
```

## prints {"mode":"copy"}: code

```
function test() {'use strict'; 0O0; }

```
