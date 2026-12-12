## tokenizes: tokens

```
if[0,2] ([2,3] name[3,4] )[4,5] comment[5,18|7,16|5,7]/* name[18,19] ([19,20] name[20,21] ([21,22] )[22,23] ,[23,24] name[24,25] ([25,26] )[26,27] )[27,28] ;[28,29] else[29,33] name[34,35] ([35,36] )[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: IfStatement[0,37]
    test: Identifier[3,4] name="a"
    consequent: ExpressionStatement[18,29]
      expression: CallExpression[18,28]
        callee: Identifier[18,19] name="f"
        arguments[0]: CallExpression[20,23]
          callee: Identifier[20,21] name="g"
        arguments[1]: CallExpression[24,27]
          callee: Identifier[24,25] name="h"
    alternate: ExpressionStatement[34,37]
      expression: CallExpression[34,37]
        callee: Identifier[34,35] name="b"
```

## prints {"mode":"beautify"}: code

```
if (a) f(g(), h()); else b();
```

## prints {"mode":"minify"}: code

```
if(a)f(g(),h());else b();
```

## prints {"mode":"copy"}: code

```
if(a)/*#__PURE__*/f(g(),h());else b()
```
