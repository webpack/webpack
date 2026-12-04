## tokenizes: tokens

```
comment[0,11|2,9|0,2]/* name[12,13] ([13,14] )[14,15] ;[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[12,16]
    expression: CallExpression[12,15]
      callee: Identifier[12,13] name="f"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
f();
```

## prints {"mode":"minify","compress":false,"mangle":false,"format":{}}: code

```
f();
```
