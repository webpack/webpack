## tokenizes: tokens

```
name[0,1] ([2,3] )[4,5] ;[5,6] name[7,8] ([9,10] )[11,12] ;[12,13] name[30,31] ([32,33] )[34,35] ;[35,36] name[37,38] ([38,39] )[40,41] ;[41,42] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body[0]: ExpressionStatement[0,6]
    expression: CallExpression[0,5]
      callee: Identifier[0,1] name="a"
  body[1]: ExpressionStatement[7,13]
    expression: CallExpression[7,12]
      callee: Identifier[7,8] name="b"
  body[2]: ExpressionStatement[30,36]
    expression: CallExpression[30,35]
      callee: Identifier[30,31] name="c"
  body[3]: ExpressionStatement[37,42]
    expression: CallExpression[37,41]
      callee: Identifier[37,38] name="d"
```

## prints {"mode":"beautify"}: code

```
a();
b();
c();
d();
```

## prints {"mode":"minify"}: code

```
a();b();c();d();
```

## prints {"mode":"copy"}: code

```
a (
);
b (
);                 c (
); d(
);

```
