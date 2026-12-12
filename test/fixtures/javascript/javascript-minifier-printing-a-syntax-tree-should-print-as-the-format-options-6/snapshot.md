## tokenizes: tokens

```
comment[0,15|2,13|0,2]/* name[16,17] ([17,18] )[18,19] ;[19,20] comment[21,28|23,26|21,23]/* name[29,30] ([30,31] )[31,32] ;[32,33] comment[34,49|36,47|34,36]/* name[50,51] ([51,52] )[52,53] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body[0]: ExpressionStatement[16,20]
    expression: CallExpression[16,19]
      callee: Identifier[16,17] name="a"
  body[1]: ExpressionStatement[29,33]
    expression: CallExpression[29,32]
      callee: Identifier[29,30] name="b"
  body[2]: ExpressionStatement[50,53]
    expression: CallExpression[50,53]
      callee: Identifier[50,51] name="c"
```

## prints {"mode":"beautify"}: code

```
a();
b();
c();
```

## prints {"mode":"minify"}: code

```
a();b();c();
```

## prints {"mode":"minify","compress":{},"format":{"comments":"all"}}: code

```
/* <\/script> */a();b();
```

## prints {"mode":"copy"}: code

```
/* </script> */ a(); /*   */ b(); /* @__PURE__ */ c()
```
