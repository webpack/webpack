## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] function[13,21] name[22,23] ([23,24] )[24,25] {[25,26] name[26,27] ;[27,28] }[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: FunctionDeclaration[13,29]
    id: Identifier[22,23] name="f"
    body: BlockStatement[25,29]
      body: ExpressionStatement[26,28]
        expression: Identifier[26,27] name="a"
```

## prints {"mode":"beautify"}: code

```
"use strict";
function f() {
  a;
}
```

## prints {"mode":"minify"}: code

```
"use strict";function f(){a}
```

## prints {"mode":"copy"}: code

```
"use strict";function f(){a;}
```
