## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] string[14,23|15,22]="use asm" ;[23,24] function[25,33] name[34,35] ([35,36] )[36,37] {[37,38] string[39,48|40,47]="use asm" ;[48,49] return[50,56] num[57,61]=16 +/-[62,63] num[64,68]=1.5 }[69,70] ([71,72] string[72,89|73,88]="not a directive" )[89,90] ;[90,91] string[92,95|93,94]="x" end=95
```

## parses: tree

```
Program[0,95] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="'use strict'"
  body[1]: ExpressionStatement[14,24] directive="use asm"
    expression: Literal[14,23] value="use asm" raw="'use asm'"
  body[2]: FunctionDeclaration[25,70]
    id: Identifier[34,35] name="f"
    body: BlockStatement[37,70]
      body[0]: ExpressionStatement[39,49] directive="use asm"
        expression: Literal[39,48] value="use asm" raw="'use asm'"
      body[1]: ReturnStatement[50,68]
        argument: BinaryExpression[57,68] operator="+"
          left: Literal[57,61] value=16 raw="0x10"
          right: Literal[64,68] value=1.5 raw="1.50"
  body[3]: ExpressionStatement[71,91]
    expression: Literal[72,89] value="not a directive" raw="'not a directive'"
  body[4]: ExpressionStatement[92,95]
    expression: Literal[92,95] value="x" raw="'x'"
```

## prints {"mode":"beautify"}: code

```
"use strict";
"use asm";
function f() {
  "use asm";
  return 0x10 + 1.50;
}
"not a directive";
"x";
```

## prints {"mode":"minify"}: code

```
"use strict";"use asm";function f(){"use asm";return 0x10+1.50}"not a directive";"x";
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
"use strict";"use asm";function f(){"use asm";return 17.5}
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
"use strict";"use asm";function f(){"use asm";return 17.5}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
'use strict';'use asm';function f(){'use asm';return 17.5}
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
"use strict"
"use asm"
function f(){"use asm"
return 17.5}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
"use strict";"use asm";function f(){"use asm";return 17.5}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
"use strict";"use asm";function f(){"use asm";return 17.5}
```

## prints {"mode":"copy"}: code

```
'use strict'; 'use asm'; function f(){ 'use asm'; return 0x10 + 1.50 } ('not a directive'); 'x'
```
