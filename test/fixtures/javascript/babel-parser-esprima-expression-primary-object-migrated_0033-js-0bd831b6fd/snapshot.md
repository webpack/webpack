## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] var[14,17] name[18,19] =[20,21] {[22,23] name[24,27] name[28,29] ([29,30] name[30,31] )[31,32] {[33,34] }[34,35] ,[35,36] name[37,38] :[38,39] num[40,42] }[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: VariableDeclaration[14,44] kind="var"
    declarations: VariableDeclarator[18,44]
      id: Identifier[18,19] name="x"
      init: ObjectExpression[22,44]
        properties[0]: Property[24,35] kind="set"
          key: Identifier[28,29] name="i"
          value: FunctionExpression[29,35]
            params: Identifier[30,31] name="x"
            body: BlockStatement[33,35]
        properties[1]: Property[37,42] kind="init"
          key: Identifier[37,38] name="i"
          value: Literal[40,42] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
"use strict";
var x = { set i(x) {}, i: 42 };
```

## prints {"mode":"minify"}: code

```
"use strict";var x={set i(x){},i:42};
```

## prints {"mode":"copy"}: code

```
"use strict"; var x = { set i(x) {}, i: 42 }
```
