## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] string[16,28|17,27]="use strict" ;[28,29] }[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: FunctionDeclaration[0,31]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="f"
    body: BlockStatement[14,31]
      body: ExpressionStatement[16,29] directive="use strict"
        expression: Literal[16,28] value="use strict" raw="'use strict'"
```

## prints {"mode":"beautify"}: code

```
function f(f) {
  "use strict";
}
```

## prints {"mode":"minify"}: code

```
function f(f){"use strict"}
```

## prints {"mode":"copy"}: code

```
function f(f) { 'use strict'; }
```
