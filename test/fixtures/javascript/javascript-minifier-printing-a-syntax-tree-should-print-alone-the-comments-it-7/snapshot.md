## tokenizes: tokens

```
comment[0,10|2,8|0,2]/* name[11,12] ([12,13] )[13,14] ;[14,15] comment[16,26|18,24|16,18]/* name[27,28] ([28,29] )[29,30] ;[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body[0]: ExpressionStatement[11,15]
    expression: CallExpression[11,14]
      callee: Identifier[11,12] name="f"
  body[1]: ExpressionStatement[27,31]
    expression: CallExpression[27,30]
      callee: Identifier[27,28] name="g"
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

## prints {"mode":"copy"}: code

```
/* keep */ f(); /* keep */ g();
```

## prints {"mode":"minify","compress":false,"mangle":false,"format":{"comments":{"regexp":"keep","flags":"g"}}}: code

```
f();/* keep */g();
```

## prints {"mode":"minify","compress":false,"mangle":false,"format":{"comments":{"regexp":"keep","flags":"y"}}}: code

```
f();g();
```
