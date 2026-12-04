## tokenizes: tokens

```
comment[0,8|2,6|0,2]/* name[9,10] ([10,11] )[11,12] ;[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[9,13]
    expression: CallExpression[9,12]
      callee: Identifier[9,10] name="f"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
f();
```

## prints {"mode":"minify","compress":false,"mangle":false,"format":{"comments":false}}: code

```
f();
```
