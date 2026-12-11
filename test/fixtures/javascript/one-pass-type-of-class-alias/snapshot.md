## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] class[14,19] name[20,21] {[22,23] }[23,24] const[25,30] name[31,32] =[33,34] name[35,36] ;[36,37] const[38,43] name[44,45] =[46,47] class[48,53] {[54,55] }[55,56] ;[56,57] name[58,65] .[65,66] name[66,69] ([69,70] typeof[70,76] name[77,78] )[78,79] ;[79,80] name[81,88] .[88,89] name[89,92] ([92,93] typeof[93,99] name[100,101] )[101,102] ;[102,103] name[104,111] .[111,112] name[112,115] ([115,116] typeof[116,122] name[123,124] )[124,125] ;[125,126] name[127,134] .[134,135] name[135,138] ([138,139] typeof[139,145] class[146,151] {[152,153] }[153,154] )[154,155] ;[155,156] end=157
```

## parses: tree

```
Program[0,157] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ClassDeclaration[14,24]
    id: Identifier[20,21] name="x"
    body: ClassBody[22,24]
  body[2]: VariableDeclaration[25,37] kind="const"
    declarations: VariableDeclarator[31,36]
      id: Identifier[31,32] name="y"
      init: Identifier[35,36] name="x"
  body[3]: VariableDeclaration[38,57] kind="const"
    declarations: VariableDeclarator[44,56]
      id: Identifier[44,45] name="z"
      init: ClassExpression[48,56]
        body: ClassBody[54,56]
  body[4]: ExpressionStatement[58,80]
    expression: CallExpression[58,79]
      callee: MemberExpression[58,69]
        object: Identifier[58,65] name="console"
        property: Identifier[66,69] name="log"
      arguments: UnaryExpression[70,78] prefix operator="typeof"
        argument: Identifier[77,78] name="x"
  body[5]: ExpressionStatement[81,103]
    expression: CallExpression[81,102]
      callee: MemberExpression[81,92]
        object: Identifier[81,88] name="console"
        property: Identifier[89,92] name="log"
      arguments: UnaryExpression[93,101] prefix operator="typeof"
        argument: Identifier[100,101] name="y"
  body[6]: ExpressionStatement[104,126]
    expression: CallExpression[104,125]
      callee: MemberExpression[104,115]
        object: Identifier[104,111] name="console"
        property: Identifier[112,115] name="log"
      arguments: UnaryExpression[116,124] prefix operator="typeof"
        argument: Identifier[123,124] name="z"
  body[7]: ExpressionStatement[127,156]
    expression: CallExpression[127,155]
      callee: MemberExpression[127,138]
        object: Identifier[127,134] name="console"
        property: Identifier[135,138] name="log"
      arguments: UnaryExpression[139,154] prefix operator="typeof"
        argument: ClassExpression[146,154]
          body: ClassBody[152,154]
```

## prints {"mode":"beautify"}: code

```
"use strict";
class x {}
const y = x;
const z = class {};
console.log(typeof x);
console.log(typeof y);
console.log(typeof z);
console.log(typeof class {});
```

## prints {"mode":"minify"}: code

```
"use strict";class x{}const y=x;const z=class{};console.log(typeof x);console.log(typeof y);console.log(typeof z);console.log(typeof class{});
```

## prints {"mode":"minify","compress":{"defaults":true,"toplevel":true,"passes":10},"mangle":false}: code

```
"use strict";console.log("function"),console.log("function"),console.log("function"),console.log("function");
```

## prints {"mode":"minify","compress":{"defaults":true,"toplevel":true,"passes":10},"mangle":true}: code

```
"use strict";console.log("function"),console.log("function"),console.log("function"),console.log("function");
```

## prints {"mode":"copy"}: code

```
"use strict";
class x {}
const y = x;
const z = class {};
console.log(typeof x);
console.log(typeof y);
console.log(typeof z);
console.log(typeof class {});

```
