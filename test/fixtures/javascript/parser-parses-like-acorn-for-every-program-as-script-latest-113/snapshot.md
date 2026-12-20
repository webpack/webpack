## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] name[14,15] =[16,17] {[18,19] name[20,21] :[21,22] num[23,24] ,[24,25] name[26,27] :[27,28] num[29,30] }[31,32] ;[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="'use strict'"
  body[1]: ExpressionStatement[14,33]
    expression: AssignmentExpression[14,32] operator="="
      left: Identifier[14,15] name="x"
      right: ObjectExpression[18,32]
        properties[0]: Property[20,24] kind="init"
          key: Identifier[20,21] name="a"
          value: Literal[23,24] value=1 raw="1"
        properties[1]: Property[26,30] kind="init"
          key: Identifier[26,27] name="a"
          value: Literal[29,30] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
"use strict";
x = { a: 1, a: 2 };
```

## prints {"mode":"minify"}: code

```
"use strict";x={a:1,a:2};
```

## prints {"mode":"copy"}: code

```
'use strict'; x = { a: 1, a: 2 };
```
