## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] var[12,15] name[16,17] =[18,19] regexp[20,23|21,22]=/a/ ||[24,26] name[27,28] ([28,29] )[29,30] ,[30,31] name[32,33] =[34,35] null[36,40] ??[41,43] name[44,45] ([45,46] )[46,47] ;[47,48] name[49,50] ([50,51] )[51,52] }[52,53] )[53,54] ([54,55] )[55,56] end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body: ExpressionStatement[0,56]
    expression: CallExpression[0,56]
      callee: FunctionExpression[1,53]
        body: BlockStatement[11,53]
          body[0]: VariableDeclaration[12,48] kind="var"
            declarations[0]: VariableDeclarator[16,30]
              id: Identifier[16,17] name="x"
              init: LogicalExpression[20,30] operator="||"
                left: Literal[20,23] raw="/a/"
                right: CallExpression[27,30]
                  callee: Identifier[27,28] name="h"
            declarations[1]: VariableDeclarator[32,47]
              id: Identifier[32,33] name="y"
              init: LogicalExpression[36,47] operator="??"
                left: Literal[36,40] raw="null"
                right: CallExpression[44,47]
                  callee: Identifier[44,45] name="h"
          body[1]: ExpressionStatement[49,52]
            expression: CallExpression[49,52]
              callee: Identifier[49,50] name="g"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var x = /a/ || h(), y = null ?? h();
    g();
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var x=/a/||h(),y=null??h();g()})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
h(),g();
```

## prints {"mode":"copy"}: code

```
(function(){var x = /a/ || h(), y = null ?? h(); g()})()
```
