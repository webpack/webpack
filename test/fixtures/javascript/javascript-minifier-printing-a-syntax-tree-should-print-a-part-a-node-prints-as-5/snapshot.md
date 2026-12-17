## tokenizes: tokens

```
!/~[0,1] comment[1,14|3,12|1,3]/* ([14,15] function[15,23] ([23,24] )[24,25] {[25,26] }[26,27] )[27,28] ([28,29] name[29,30] ([30,31] )[31,32] ,[32,33] name[33,34] ([34,35] )[35,36] )[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: ExpressionStatement[0,37]
    expression: UnaryExpression[0,37] prefix operator="!"
      argument: CallExpression[14,37]
        callee: FunctionExpression[15,27]
          body: BlockStatement[25,27]
        arguments[0]: CallExpression[29,32]
          callee: Identifier[29,30] name="g"
        arguments[1]: CallExpression[33,36]
          callee: Identifier[33,34] name="h"
```

## prints {"mode":"beautify"}: code

```
!function () {}(g(), h());
```

## prints {"mode":"minify"}: code

```
!function(){}(g(),h());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
g(),h();
```

## prints {"mode":"copy"}: code

```
!/*@__PURE__*/(function(){})(g(),h())
```
