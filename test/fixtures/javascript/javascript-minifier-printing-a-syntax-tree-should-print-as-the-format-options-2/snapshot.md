## tokenizes: tokens

```
comment[0,10|2,8|0,2]/* name[11,12] ([12,13] )[13,14] ;[14,15] comment[16,29|18,29|16,18]// name[30,31] ([31,32] )[32,33] ;[33,34] comment[35,43|37,41|35,37]/* name[44,45] ([45,46] )[46,47] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body[0]: ExpressionStatement[11,15]
    expression: CallExpression[11,14]
      callee: Identifier[11,12] name="a"
  body[1]: ExpressionStatement[30,34]
    expression: CallExpression[30,33]
      callee: Identifier[30,31] name="b"
  body[2]: ExpressionStatement[44,47]
    expression: CallExpression[44,47]
      callee: Identifier[44,45] name="c"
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

## prints {"mode":"minify","compress":{},"format":{"comments":"some"}}: code

```
/*! lic */a();// @license x
b();c();
```

## prints {"mode":"copy"}: code

```
/*! lic */ a(); // @license x
b(); /* no */ c()
```
