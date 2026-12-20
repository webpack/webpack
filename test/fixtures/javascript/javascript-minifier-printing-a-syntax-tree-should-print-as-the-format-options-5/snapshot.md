## tokenizes: tokens

```
comment[0,11|2,9|0,2]/* name[12,13] ([13,14] )[14,15] ;[15,16] comment[17,30|19,28|17,19]/* name[31,32] ([32,33] )[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body[0]: ExpressionStatement[12,16]
    expression: CallExpression[12,15]
      callee: Identifier[12,13] name="a"
  body[1]: ExpressionStatement[31,34]
    expression: CallExpression[31,34]
      callee: Identifier[31,32] name="f"
```

## prints {"mode":"beautify"}: code

```
a();
f();
```

## prints {"mode":"minify"}: code

```
a();f();
```

## prints {"mode":"minify","compress":{},"format":{"comments":false,"preserve_annotations":true}}: code

```
a();
```

## prints {"mode":"copy"}: code

```
/* plain */ a(); /*#__PURE__*/ f()
```
