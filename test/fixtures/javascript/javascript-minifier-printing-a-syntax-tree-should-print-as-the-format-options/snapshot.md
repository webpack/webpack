## tokenizes: tokens

```
comment[0,10|2,8|0,2]/* name[11,12] ([12,13] )[13,14] ;[14,15] comment[16,26|18,24|16,18]/* name[27,28] ([28,29] )[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body[0]: ExpressionStatement[11,15]
    expression: CallExpression[11,14]
      callee: Identifier[11,12] name="a"
  body[1]: ExpressionStatement[27,30]
    expression: CallExpression[27,30]
      callee: Identifier[27,28] name="b"
```

## prints {"mode":"beautify"}: code

```
a();
b();
```

## prints {"mode":"minify"}: code

```
a();b();
```

## prints {"mode":"minify","compress":{},"format":{"comments":"/keep/"}}: code

```
/* keep */a();b();
```

## prints {"mode":"minify","compress":{},"format":{"comments":{"fixture":"keepComment"}}}: code

```
/* keep */a();b();
```

## prints {"mode":"copy"}: code

```
/* keep */ a(); /* drop */ b()
```
