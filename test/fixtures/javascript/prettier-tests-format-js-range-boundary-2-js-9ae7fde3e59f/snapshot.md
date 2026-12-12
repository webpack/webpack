## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[12,13] {[13,14] name[15,16] ([17,18] )[19,20] ;[20,21] name[22,23] ([24,25] )[26,27] ;[27,28] name[45,46] ([47,48] )[49,50] ;[50,51] name[52,53] ([53,54] )[55,56] ;[56,57] }[59,60] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body: FunctionDeclaration[0,60]
    id: Identifier[9,10] name="a"
    body: BlockStatement[13,60]
      body[0]: ExpressionStatement[15,21]
        expression: CallExpression[15,20]
          callee: Identifier[15,16] name="a"
      body[1]: ExpressionStatement[22,28]
        expression: CallExpression[22,27]
          callee: Identifier[22,23] name="b"
      body[2]: ExpressionStatement[45,51]
        expression: CallExpression[45,50]
          callee: Identifier[45,46] name="c"
      body[3]: ExpressionStatement[52,57]
        expression: CallExpression[52,56]
          callee: Identifier[52,53] name="d"
```

## prints {"mode":"beautify"}: code

```
function a() {
  a();
  b();
  c();
  d();
}
```

## prints {"mode":"minify"}: code

```
function a(){a();b();c();d()}
```

## prints {"mode":"copy"}: code

```
function a(
){
a (
);
b (
);                 c (
); d(
);

}

```
