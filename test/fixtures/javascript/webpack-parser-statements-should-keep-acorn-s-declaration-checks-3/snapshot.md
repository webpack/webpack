## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] string[14,26|15,25]="use strict" ;[26,27] return[28,34] num[35,36] ;[36,37] }[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: FunctionDeclaration[0,39]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,39]
      body[0]: ExpressionStatement[14,27] directive="use strict"
        expression: Literal[14,26] value="use strict" raw="'use strict'"
      body[1]: ReturnStatement[28,37]
        argument: Literal[35,36] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f() {
  "use strict";
  return 1;
}
```

## prints {"mode":"minify"}: code

```
function f(){"use strict";return 1}
```

## prints {"mode":"copy"}: code

```
function f(){ 'use strict'; return 1; }
```
