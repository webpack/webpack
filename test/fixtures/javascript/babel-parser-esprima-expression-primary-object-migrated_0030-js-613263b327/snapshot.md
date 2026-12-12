## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] name[13,14] =[14,15] {[15,16] name[16,17] :[17,18] num[18,19] ,[19,20] name[20,21] :[21,22] num[22,23] }[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[13,24]
    expression: AssignmentExpression[13,24] operator="="
      left: Identifier[13,14] name="x"
      right: ObjectExpression[15,24]
        properties[0]: Property[16,19] kind="init"
          key: Identifier[16,17] name="y"
          value: Literal[18,19] value=1 raw="1"
        properties[1]: Property[20,23] kind="init"
          key: Identifier[20,21] name="y"
          value: Literal[22,23] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
"use strict";
x = { y: 1, y: 1 };
```

## prints {"mode":"minify"}: code

```
"use strict";x={y:1,y:1};
```

## prints {"mode":"copy"}: code

```
"use strict";x={y:1,y:1}
```
