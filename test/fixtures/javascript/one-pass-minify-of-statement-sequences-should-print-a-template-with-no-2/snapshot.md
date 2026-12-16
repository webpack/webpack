## tokenizes: tokens

```
`[0,1] template[1,6]="a${b" `[6,7] ;[7,8] string[8,20|9,19]="use strict" ;[20,21] var[21,24] name[25,26] =[26,27] function[27,35] ([35,36] )[36,37] {[37,38] return[38,44] this[45,49] }[49,50] ([50,51] )[51,52] ;[52,53] name[53,60] .[60,61] name[61,64] ([64,65] typeof[65,71] name[72,73] )[73,74] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body[0]: ExpressionStatement[0,8]
    expression: TemplateLiteral[0,7]
      quasis: TemplateElement[1,6] value={"raw":"a\\${b","cooked":"a${b"} tail
  body[1]: ExpressionStatement[8,21]
    expression: Literal[8,20] value="use strict" raw="\"use strict\""
  body[2]: VariableDeclaration[21,53] kind="var"
    declarations: VariableDeclarator[25,52]
      id: Identifier[25,26] name="t"
      init: CallExpression[27,52]
        callee: FunctionExpression[27,50]
          body: BlockStatement[37,50]
            body: ReturnStatement[38,49]
              argument: ThisExpression[45,49]
  body[3]: ExpressionStatement[53,74]
    expression: CallExpression[53,74]
      callee: MemberExpression[53,64]
        object: Identifier[53,60] name="console"
        property: Identifier[61,64] name="log"
      arguments: UnaryExpression[65,73] prefix operator="typeof"
        argument: Identifier[72,73] name="t"
```

## prints {"mode":"beautify"}: code

```
`a\${b`;
"use strict";
var t =
  function () {
    return this;
  }();
console.log(typeof t);
```

## prints {"mode":"minify"}: code

```
`a\${b`;"use strict";var t=function(){return this}();console.log(typeof t);
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":{}}: code

```
`a\${b`;"use strict";var t=function(){return this}();console.log(typeof t);
```

## prints {"mode":"copy"}: code

```
`a\${b`;"use strict";var t=function(){return this}();console.log(typeof t)
```
