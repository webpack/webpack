## tokenizes: tokens

```
void[0,4] comment[5,18|7,16|5,7]/* ([18,19] function[19,27] ([27,28] )[28,29] {[29,30] }[30,31] )[31,32] ([32,33] name[33,34] ([34,35] )[35,36] ,[36,37] name[37,38] ([38,39] )[39,40] )[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: ExpressionStatement[0,41]
    expression: UnaryExpression[0,41] prefix operator="void"
      argument: CallExpression[18,41]
        callee: FunctionExpression[19,31]
          body: BlockStatement[29,31]
        arguments[0]: CallExpression[33,36]
          callee: Identifier[33,34] name="g"
        arguments[1]: CallExpression[37,40]
          callee: Identifier[37,38] name="h"
```

## prints {"mode":"beautify"}: code

```
void function () {}(g(), h());
```

## prints {"mode":"minify"}: code

```
void function(){}(g(),h());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
g(),h();
```

## prints {"mode":"copy"}: code

```
void /*@__PURE__*/(function(){})(g(),h())
```
