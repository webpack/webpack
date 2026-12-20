## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] var[14,17] name[18,19] =[20,21] {[22,23] name[24,25] :[25,26] num[27,29] ,[29,30] name[31,34] name[35,36] ([36,37] )[37,38] {[39,40] }[40,41] }[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: VariableDeclaration[14,43] kind="var"
    declarations: VariableDeclarator[18,43]
      id: Identifier[18,19] name="x"
      init: ObjectExpression[22,43]
        properties[0]: Property[24,29] kind="init"
          key: Identifier[24,25] name="i"
          value: Literal[27,29] value=42 raw="42"
        properties[1]: Property[31,41] kind="get"
          key: Identifier[35,36] name="i"
          value: FunctionExpression[36,41]
            body: BlockStatement[39,41]
```

## prints {"mode":"beautify"}: code

```
"use strict";
var x = { i: 42, get i() {} };
```

## prints {"mode":"minify"}: code

```
"use strict";var x={i:42,get i(){}};
```

## prints {"mode":"copy"}: code

```
"use strict"; var x = { i: 42, get i() {} }
```
