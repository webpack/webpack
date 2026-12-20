## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] class[14,19] name[20,21] {[22,23] }[23,24] const[25,30] name[31,32] =[33,34] name[35,36] ;[36,37] name[38,45] .[45,46] name[46,49] ([49,50] typeof[50,56] name[57,58] ,[58,59] typeof[60,66] name[67,68] )[68,69] ;[69,70] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ClassDeclaration[14,24]
    id: Identifier[20,21] name="x"
    body: ClassBody[22,24]
  body[2]: VariableDeclaration[25,37] kind="const"
    declarations: VariableDeclarator[31,36]
      id: Identifier[31,32] name="y"
      init: Identifier[35,36] name="x"
  body[3]: ExpressionStatement[38,70]
    expression: CallExpression[38,69]
      callee: MemberExpression[38,49]
        object: Identifier[38,45] name="console"
        property: Identifier[46,49] name="log"
      arguments[0]: UnaryExpression[50,58] prefix operator="typeof"
        argument: Identifier[57,58] name="x"
      arguments[1]: UnaryExpression[60,68] prefix operator="typeof"
        argument: Identifier[67,68] name="y"
```

## prints {"mode":"beautify"}: code

```
"use strict";
class x {}
const y = x;
console.log(typeof x, typeof y);
```

## prints {"mode":"minify"}: code

```
"use strict";class x{}const y=x;console.log(typeof x,typeof y);
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
console.log("function","function");
```

## prints {"mode":"copy"}: code

```
"use strict";
class x {}
const y = x;
console.log(typeof x, typeof y);

```
