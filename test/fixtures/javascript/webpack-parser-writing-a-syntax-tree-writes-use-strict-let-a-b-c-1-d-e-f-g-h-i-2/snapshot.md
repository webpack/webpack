## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] name[14,17] {[18,19] name[20,21] ,[21,22] name[23,24] :[24,25] [[26,27] name[27,28] =[29,30] num[31,32] ,[32,33] ...[34,37] name[37,38] ][38,39] ,[39,40] ...[41,44] name[44,45] }[46,47] =[48,49] name[50,51] ;[51,52] ([53,54] name[54,55] )[55,56] =[57,58] name[59,60] ,[60,61] name[62,63] _=[64,66] num[67,68] ;[68,69] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: VariableDeclaration[14,52] kind="let"
    declarations: VariableDeclarator[18,51]
      id: ObjectPattern[18,47]
        properties[0]: Property[20,21] shorthand kind="init"
          key: Identifier[20,21] name="a"
          value: Identifier[20,21] name="a"
        properties[1]: Property[23,39] kind="init"
          key: Identifier[23,24] name="b"
          value: ArrayPattern[26,39]
            elements[0]: AssignmentPattern[27,32]
              left: Identifier[27,28] name="c"
              right: Literal[31,32] value=1 raw="1"
            elements[1]: RestElement[34,38]
              argument: Identifier[37,38] name="d"
        properties[2]: RestElement[41,45]
          argument: Identifier[44,45] name="e"
      init: Identifier[50,51] name="f"
  body[2]: ExpressionStatement[53,69]
    expression: SequenceExpression[53,68]
      expressions[0]: AssignmentExpression[53,60] operator="="
        left: Identifier[54,55] name="g"
        right: Identifier[59,60] name="h"
      expressions[1]: AssignmentExpression[62,68] operator="+="
        left: Identifier[62,63] name="i"
        right: Literal[67,68] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
"use strict";
let { a, b: [c = 1, ...d], ...e } = f;
g = h, i += 2;
```

## prints {"mode":"minify"}: code

```
"use strict";let{a,b:[c=1,...d],...e}=f;g=h,i+=2;
```

## prints {"mode":"copy"}: code

```
"use strict"; let { a, b: [c = 1, ...d], ...e } = f; (g) = h, i += 2;
```
