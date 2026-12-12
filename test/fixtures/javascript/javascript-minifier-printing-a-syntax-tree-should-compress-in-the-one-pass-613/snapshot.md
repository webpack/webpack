## tokenizes: tokens

```
if[0,2] ([2,3] name[3,4] )[4,5] if[5,7] ([7,8] num[8,9] ?[9,10] name[10,11] ||[11,13] name[13,14] :[14,15] num[15,16] )[16,17] name[17,18] ([18,19] )[19,20] ;[20,21] if[21,23] ([23,24] name[24,25] )[25,26] if[26,28] ([28,29] num[29,30] ?[30,31] name[31,32] :[32,33] num[33,34] )[34,35] name[35,36] ([36,37] )[37,38] ;[38,39] if[39,41] ([41,42] name[42,43] )[43,44] if[44,46] ([46,47] num[47,48] ||[48,50] ([50,51] name[51,52] ||[52,54] name[54,55] )[55,56] )[56,57] name[57,58] ([58,59] )[59,60] ;[60,61] if[61,63] ([63,64] name[64,65] )[65,66] if[66,68] ([68,69] num[69,70] ||[70,72] name[72,73] )[73,74] name[74,75] ([75,76] )[76,77] end=77
```

## parses: tree

```
Program[0,77] sourceType="module"
  body[0]: IfStatement[0,21]
    test: Identifier[3,4] name="c"
    consequent: IfStatement[5,21]
      test: ConditionalExpression[8,16]
        test: Literal[8,9] value=1 raw="1"
        consequent: LogicalExpression[10,14] operator="||"
          left: Identifier[10,11] name="a"
          right: Identifier[13,14] name="b"
        alternate: Literal[15,16] value=0 raw="0"
      consequent: ExpressionStatement[17,21]
        expression: CallExpression[17,20]
          callee: Identifier[17,18] name="d"
  body[1]: IfStatement[21,39]
    test: Identifier[24,25] name="c"
    consequent: IfStatement[26,39]
      test: ConditionalExpression[29,34]
        test: Literal[29,30] value=1 raw="1"
        consequent: Identifier[31,32] name="a"
        alternate: Literal[33,34] value=0 raw="0"
      consequent: ExpressionStatement[35,39]
        expression: CallExpression[35,38]
          callee: Identifier[35,36] name="d"
  body[2]: IfStatement[39,61]
    test: Identifier[42,43] name="c"
    consequent: IfStatement[44,61]
      test: LogicalExpression[47,56] operator="||"
        left: Literal[47,48] value=0 raw="0"
        right: LogicalExpression[51,55] operator="||"
          left: Identifier[51,52] name="a"
          right: Identifier[54,55] name="b"
      consequent: ExpressionStatement[57,61]
        expression: CallExpression[57,60]
          callee: Identifier[57,58] name="d"
  body[3]: IfStatement[61,77]
    test: Identifier[64,65] name="c"
    consequent: IfStatement[66,77]
      test: LogicalExpression[69,73] operator="||"
        left: Literal[69,70] value=0 raw="0"
        right: Identifier[72,73] name="a"
      consequent: ExpressionStatement[74,77]
        expression: CallExpression[74,77]
          callee: Identifier[74,75] name="d"
```

## prints {"mode":"beautify"}: code

```
if (c) if (1 ? a || b : 0) d();
if (c) if (1 ? a : 0) d();
if (c) if (0 || (a || b)) d();
if (c) if (0 || a) d();
```

## prints {"mode":"minify"}: code

```
if(c)if(1?a||b:0)d();if(c)if(1?a:0)d();if(c)if(0||(a||b))d();if(c)if(0||a)d();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
if(c)if(a||b)d();if(c&&a)d();if(c)if(a||b)d();if(c&&a)d();
```

## prints {"mode":"copy"}: code

```
if(c)if(1?a||b:0)d();if(c)if(1?a:0)d();if(c)if(0||(a||b))d();if(c)if(0||a)d()
```
