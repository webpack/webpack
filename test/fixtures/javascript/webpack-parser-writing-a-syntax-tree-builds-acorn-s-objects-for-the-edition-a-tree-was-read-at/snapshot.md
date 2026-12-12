## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] name[14,15] .[15,16] name[16,17] ([17,18] name[18,19] )[19,20] ;[20,21] ([22,23] {[23,24] name[25,26] :[26,27] num[28,29] }[30,31] )[31,32] ;[32,33] function[34,42] name[43,44] ([44,45] )[45,46] {[47,48] }[48,49] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,21]
    expression: CallExpression[14,20]
      callee: MemberExpression[14,17]
        object: Identifier[14,15] name="a"
        property: Identifier[16,17] name="b"
      arguments: Identifier[18,19] name="c"
  body[2]: ExpressionStatement[22,33]
    expression: ObjectExpression[23,31]
      properties: Property[25,29] kind="init"
        key: Identifier[25,26] name="d"
        value: Literal[28,29] value=1 raw="1"
  body[3]: FunctionDeclaration[34,49]
    id: Identifier[43,44] name="e"
    body: BlockStatement[47,49]
```

## prints {"mode":"beautify"}: code

```
"use strict";
a.b(c);
({ d: 1 });
function e() {}
```

## prints {"mode":"minify"}: code

```
"use strict";a.b(c);({d:1});function e(){}
```

## prints {"mode":"copy"}: code

```
"use strict"; a.b(c); ({ d: 1 }); function e() {}

```
