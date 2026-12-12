## tokenizes: tokens

```
comment[0,13|2,11|0,2]/* name[14,15] ([15,16] )[16,17] ;[17,18] comment[19,38|21,36|19,21]/* name[39,40] ([40,41] )[41,42] ;[42,43] comment[44,64|46,62|44,46]/* name[65,66] ([66,67] )[67,68] end=68
```

## parses: tree

```
Program[0,68] sourceType="module"
  body[0]: ExpressionStatement[14,18]
    expression: CallExpression[14,17]
      callee: Identifier[14,15] name="f"
  body[1]: ExpressionStatement[39,43]
    expression: CallExpression[39,42]
      callee: Identifier[39,40] name="g"
  body[2]: ExpressionStatement[65,68]
    expression: CallExpression[65,68]
      callee: Identifier[65,66] name="h"
```

## prints {"mode":"beautify"}: code

```
f();
g();
h();
```

## prints {"mode":"minify"}: code

```
f();g();h();
```

## prints {"mode":"minify","compress":{},"format":{"preserve_annotations":true}}: code

```
/* @__NOINLINE__ */g();
```

## prints {"mode":"copy"}: code

```
/*#__PURE__*/ f(); /* @__NOINLINE__ */ g(); /* text @__PURE__ */ h()
```
