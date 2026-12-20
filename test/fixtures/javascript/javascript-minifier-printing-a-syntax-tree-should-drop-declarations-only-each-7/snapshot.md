## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] var[12,15] name[16,17] =[18,19] regexp[20,23|21,22]=/a/ &&[24,26] name[27,28] ([28,29] )[29,30] ,[30,31] name[32,33] =[34,35] num[36,37] ||[38,40] name[41,42] ([42,43] )[43,44] ,[44,45] name[46,47] =[48,49] num[50,51] ??[52,54] name[55,56] ([56,57] )[57,58] ;[58,59] name[60,61] ([61,62] )[62,63] }[63,64] )[64,65] ([65,66] )[66,67] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body: ExpressionStatement[0,67]
    expression: CallExpression[0,67]
      callee: FunctionExpression[1,64]
        body: BlockStatement[11,64]
          body[0]: VariableDeclaration[12,59] kind="var"
            declarations[0]: VariableDeclarator[16,30]
              id: Identifier[16,17] name="x"
              init: LogicalExpression[20,30] operator="&&"
                left: Literal[20,23] raw="/a/"
                right: CallExpression[27,30]
                  callee: Identifier[27,28] name="h"
            declarations[1]: VariableDeclarator[32,44]
              id: Identifier[32,33] name="y"
              init: LogicalExpression[36,44] operator="||"
                left: Literal[36,37] value=1 raw="1"
                right: CallExpression[41,44]
                  callee: Identifier[41,42] name="h"
            declarations[2]: VariableDeclarator[46,58]
              id: Identifier[46,47] name="z"
              init: LogicalExpression[50,58] operator="??"
                left: Literal[50,51] value=0 raw="0"
                right: CallExpression[55,58]
                  callee: Identifier[55,56] name="h"
          body[1]: ExpressionStatement[60,63]
            expression: CallExpression[60,63]
              callee: Identifier[60,61] name="g"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var x = /a/ && h(), y = 1 || h(), z = 0 ?? h();
    g();
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var x=/a/&&h(),y=1||h(),z=0??h();g()})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
h(),g();
```

## prints {"mode":"copy"}: code

```
(function(){var x = /a/ && h(), y = 1 || h(), z = 0 ?? h(); g()})()
```
