## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
```

## prints {"mode":"beautify"}: code

```
"use strict";
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"setText","args":[{"Part":"directive"},"x"]}]}}: visits

```
ExpressionStatement[0,13] !setText: javascript syntax: an ExpressionStatement's directive cannot be "x": it follows from the node's other fields
```
