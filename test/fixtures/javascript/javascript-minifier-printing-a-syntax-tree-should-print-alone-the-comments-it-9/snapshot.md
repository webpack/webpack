## tokenizes: tokens

```
comment[0,10|2,8|0,2]/* name[11,12] ([12,13] )[13,14] ;[14,15] comment[16,23|18,21|16,18]/* name[24,25] ([25,26] )[26,27] ;[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body[0]: ExpressionStatement[11,15]
    expression: CallExpression[11,14]
      callee: Identifier[11,12] name="f"
  body[1]: ExpressionStatement[24,28]
    expression: CallExpression[24,27]
      callee: Identifier[24,25] name="g"
```

## prints {"mode":"beautify"}: code

```
f();
g();
```

## prints {"mode":"minify"}: code

```
f();g();
```

## prints {"mode":"minify","compress":false,"mangle":false,"format":{"comments":"/keep/g"}}: code

```
/* keep */f();g();
```

## prints {"mode":"copy"}: code

```
/* keep */ f(); /* x */ g();
```
