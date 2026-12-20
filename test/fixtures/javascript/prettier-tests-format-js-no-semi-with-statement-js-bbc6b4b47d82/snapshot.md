## tokenizes: tokens

```
with[0,4] ([4,5] num[5,6] )[6,7] name[8,11] comment[13,18|15,18|13,15]// ;[19,20] [[20,21] ][21,22] with[24,28] ([28,29] num[29,30] )[30,31] name[32,35] comment[37,42|39,42|37,39]// ;[43,44] name[44,47] comment[49,67|51,67|49,51]// with[68,72] ([75,76] num[79,80] )[80,81] name[84,87] ([88,89] )[92,93] ;[95,96] [[96,97] ][97,98] with[100,104] ([104,105] num[105,106] )[106,107] name[108,111] comment[112,125|114,123|112,114]/* ;[126,127] end=128
```

## parses: tree

```
Program[0,128] sourceType="script"
  body[0]: WithStatement[0,20]
    object: Literal[5,6] value=1 raw="1"
    body: ExpressionStatement[8,20]
      expression: Identifier[8,11] name="foo"
  body[1]: ExpressionStatement[20,22]
    expression: ArrayExpression[20,22]
  body[2]: WithStatement[24,44]
    object: Literal[29,30] value=1 raw="1"
    body: ExpressionStatement[32,44]
      expression: Identifier[32,35] name="foo"
  body[3]: ExpressionStatement[44,47]
    expression: Identifier[44,47] name="foo"
  body[4]: WithStatement[68,96]
    object: Literal[79,80] value=1 raw="1"
    body: ExpressionStatement[84,96]
      expression: CallExpression[84,93]
        callee: Identifier[84,87] name="foo"
  body[5]: ExpressionStatement[96,98]
    expression: ArrayExpression[96,98]
  body[6]: WithStatement[100,127]
    object: Literal[105,106] value=1 raw="1"
    body: ExpressionStatement[108,127]
      expression: Identifier[108,111] name="foo"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:0)
```
