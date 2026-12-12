## tokenizes: tokens

```
name[0,5] ([5,6] name[6,7] ([7,8] )[8,9] )[9,10] ;[10,11] comment[11,24|13,22|11,13]/* name[24,25] ([25,26] name[26,27] ([27,28] )[28,29] )[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body[0]: ExpressionStatement[0,11]
    expression: CallExpression[0,10]
      callee: Identifier[0,5] name="debug"
      arguments: CallExpression[6,9]
        callee: Identifier[6,7] name="g"
  body[1]: ExpressionStatement[24,30]
    expression: CallExpression[24,30]
      callee: Identifier[24,25] name="f"
      arguments: CallExpression[26,29]
        callee: Identifier[26,27] name="g"
```

## prints {"mode":"beautify"}: code

```
debug(g());
f(g());
```

## prints {"mode":"minify"}: code

```
debug(g());f(g());
```

## prints {"mode":"minify","compress":{"pure_funcs":["debug"]},"mangle":{"toplevel":false}}: code

```
g(),g();
```

## prints {"mode":"copy"}: code

```
debug(g());/*@__PURE__*/f(g())
```
