## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] ([14,15] {[15,16] name[17,18] :[18,19] num[20,21] ,[21,22] name[23,24] :[24,25] num[26,27] }[28,29] )[29,30] ;[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="'use strict'"
  body[1]: ExpressionStatement[14,31]
    expression: ObjectExpression[15,29]
      properties[0]: Property[17,21] kind="init"
        key: Identifier[17,18] name="a"
        value: Literal[20,21] value=1 raw="1"
      properties[1]: Property[23,27] kind="init"
        key: Identifier[23,24] name="a"
        value: Literal[26,27] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
"use strict";
({ a: 1, a: 2 });
```

## prints {"mode":"minify"}: code

```
"use strict";({a:1,a:2});
```

## prints {"mode":"copy"}: code

```
'use strict'; ({ a: 1, a: 2 });
```
