## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] var[14,17] name[18,19] =[20,21] {[22,23] name[24,27] name[28,29] ([29,30] )[30,31] {[32,33] }[33,34] ,[34,35] name[36,39] name[40,41] ([41,42] )[42,43] {[44,45] }[45,46] }[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: VariableDeclaration[14,48] kind="var"
    declarations: VariableDeclarator[18,48]
      id: Identifier[18,19] name="x"
      init: ObjectExpression[22,48]
        properties[0]: Property[24,34] kind="get"
          key: Identifier[28,29] name="i"
          value: FunctionExpression[29,34]
            body: BlockStatement[32,34]
        properties[1]: Property[36,46] kind="get"
          key: Identifier[40,41] name="i"
          value: FunctionExpression[41,46]
            body: BlockStatement[44,46]
```

## prints {"mode":"beautify"}: code

```
"use strict";
var x = { get i() {}, get i() {} };
```

## prints {"mode":"minify"}: code

```
"use strict";var x={get i(){},get i(){}};
```

## prints {"mode":"copy"}: code

```
"use strict"; var x = { get i() {}, get i() {} }
```
