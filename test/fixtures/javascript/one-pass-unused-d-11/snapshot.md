## tokenizes: tokens

```
for[0,3] ([4,5] ([5,6] !/~[6,7] name[7,8] ||[9,11] name[12,13] ==/!=/===/!==[14,17] name[18,19] )[19,20] &&[21,23] name[24,25] ([25,26] )[26,27] ;[27,28] name[29,30] ([30,31] )[31,32] ;[32,33] ([34,35] !/~[35,36] name[36,37] ||[38,40] name[41,42] ==/!=/===/!==[43,46] name[47,48] )[48,49] &&[50,52] name[53,54] ([54,55] )[55,56] )[56,57] name[58,59] ([59,60] )[60,61] ;[61,62] for[63,66] ([67,68] num[68,69] ,[69,70] name[71,72] ([72,73] )[73,74] ;[74,75] name[76,77] ([77,78] )[78,79] ;[79,80] name[81,82] ,[82,83] name[84,85] ([85,86] )[86,87] )[87,88] name[89,90] ([90,91] )[91,92] ;[92,93] end=94
```

## parses: tree

```
Program[0,94] sourceType="module"
  body[0]: ForStatement[0,62]
    init: LogicalExpression[5,27] operator="&&"
      left: LogicalExpression[6,19] operator="||"
        left: UnaryExpression[6,8] prefix operator="!"
          argument: Identifier[7,8] name="a"
        right: BinaryExpression[12,19] operator="==="
          left: Identifier[12,13] name="b"
          right: Identifier[18,19] name="c"
      right: CallExpression[24,27]
        callee: Identifier[24,25] name="d"
    test: CallExpression[29,32]
      callee: Identifier[29,30] name="e"
    update: LogicalExpression[34,56] operator="&&"
      left: LogicalExpression[35,48] operator="||"
        left: UnaryExpression[35,37] prefix operator="!"
          argument: Identifier[36,37] name="f"
        right: BinaryExpression[41,48] operator="==="
          left: Identifier[41,42] name="g"
          right: Identifier[47,48] name="h"
      right: CallExpression[53,56]
        callee: Identifier[53,54] name="i"
    body: ExpressionStatement[58,62]
      expression: CallExpression[58,61]
        callee: Identifier[58,59] name="j"
  body[1]: ForStatement[63,93]
    init: SequenceExpression[68,74]
      expressions[0]: Literal[68,69] value=1 raw="1"
      expressions[1]: CallExpression[71,74]
        callee: Identifier[71,72] name="k"
    test: CallExpression[76,79]
      callee: Identifier[76,77] name="e"
    update: SequenceExpression[81,87]
      expressions[0]: Identifier[81,82] name="l"
      expressions[1]: CallExpression[84,87]
        callee: Identifier[84,85] name="m"
    body: ExpressionStatement[89,93]
      expression: CallExpression[89,92]
        callee: Identifier[89,90] name="j"
```

## prints {"mode":"beautify"}: code

```
for ((!a || b === c) && d(); e(); (!f || g === h) && i()) j();
for (1, k(); e(); l, m()) j();
```

## prints {"mode":"minify"}: code

```
for((!a||b===c)&&d();e();(!f||g===h)&&i())j();for(1,k();e();l,m())j();
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
for(a&&b!==c||d();e();f&&g!==h||i())j();for(k();e();l,m())j();
```

## prints {"mode":"copy"}: code

```
for ((!a || b === c) && d(); e(); (!f || g === h) && i()) j();
for (1, k(); e(); l, m()) j();

```
