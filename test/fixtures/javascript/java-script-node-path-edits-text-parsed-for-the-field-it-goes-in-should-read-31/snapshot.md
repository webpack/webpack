## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] string[13,25|14,24]="use strict" ;[25,26] name[26,27] ;[27,28] }[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: FunctionDeclaration[0,29]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,29]
      body[0]: ExpressionStatement[13,26] directive="use strict"
        expression: Literal[13,25] value="use strict" raw="\"use strict\""
      body[1]: ExpressionStatement[26,28]
        expression: Identifier[26,27] name="a"
```

## prints {"mode":"beautify"}: code

```
function f() {
  "use strict";
  a;
}
```

## prints {"mode":"minify"}: code

```
function f(){"use strict";a}
```

## prints {"mode":"copy"}: code

```
function f(){"use strict";a;}
```
