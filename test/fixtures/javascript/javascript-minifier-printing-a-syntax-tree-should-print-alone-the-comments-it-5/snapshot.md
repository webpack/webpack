## tokenizes: tokens

```
comment[0,13|2,11|0,2]/* name[14,15] ([15,16] )[16,17] ;[17,18] comment[19,26|21,24|19,21]/* name[27,28] ([28,29] )[29,30] ;[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body[0]: ExpressionStatement[14,18]
    expression: CallExpression[14,17]
      callee: Identifier[14,15] name="f"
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

## prints {"mode":"minify","compress":false,"mangle":false,"format":{"comments":false,"preserve_annotations":true}}: code

```
/*#__PURE__*/f();g();
```

## prints {"mode":"copy"}: code

```
/*#__PURE__*/ f(); /* x */ g();
```
