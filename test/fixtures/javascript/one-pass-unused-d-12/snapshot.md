## tokenizes: tokens

```
name[0,1] ([1,2] )[2,3] ||[4,6] ([7,8] ([8,9] !/~[9,10] name[10,11] ||[12,14] name[15,16] ==/!=/===/!==[17,20] name[21,22] )[22,23] &&[24,26] name[27,28] ([28,29] )[29,30] )[30,31] ;[31,32] name[33,34] ([34,35] )[35,36] &&[37,39] ([40,41] ([41,42] !/~[42,43] name[43,44] ||[45,47] name[48,49] ==/!=/===/!==[50,53] name[54,55] )[55,56] &&[57,59] name[60,61] ([61,62] )[62,63] )[63,64] ;[64,65] name[66,67] ([67,68] )[68,69] ||[70,72] ([73,74] ([74,75] name[75,76] ==/!=/===/!==[77,80] name[81,82] ||[83,85] name[86,87] ==/!=/===/!==[88,91] name[92,93] )[93,94] &&[95,97] name[98,99] ([99,100] )[100,101] )[101,102] ;[102,103] name[104,105] ([105,106] )[106,107] ||[108,110] ([111,112] name[112,113] ==/!=/===/!==[114,116] null[117,121] &&[122,124] name[125,126] ([126,127] )[127,128] )[128,129] ;[129,130] name[131,132] ==/!=/===/!==[133,135] null[136,140] &&[141,143] name[144,145] ([145,146] )[146,147] ;[147,148] end=149
```

## parses: tree

```
Program[0,149] sourceType="module"
  body[0]: ExpressionStatement[0,32]
    expression: LogicalExpression[0,31] operator="||"
      left: CallExpression[0,3]
        callee: Identifier[0,1] name="u"
      right: LogicalExpression[8,30] operator="&&"
        left: LogicalExpression[9,22] operator="||"
          left: UnaryExpression[9,11] prefix operator="!"
            argument: Identifier[10,11] name="a"
          right: BinaryExpression[15,22] operator="==="
            left: Identifier[15,16] name="b"
            right: Identifier[21,22] name="c"
        right: CallExpression[27,30]
          callee: Identifier[27,28] name="d"
  body[1]: ExpressionStatement[33,65]
    expression: LogicalExpression[33,64] operator="&&"
      left: CallExpression[33,36]
        callee: Identifier[33,34] name="u"
      right: LogicalExpression[41,63] operator="&&"
        left: LogicalExpression[42,55] operator="||"
          left: UnaryExpression[42,44] prefix operator="!"
            argument: Identifier[43,44] name="a"
          right: BinaryExpression[48,55] operator="==="
            left: Identifier[48,49] name="b"
            right: Identifier[54,55] name="c"
        right: CallExpression[60,63]
          callee: Identifier[60,61] name="d"
  body[2]: ExpressionStatement[66,103]
    expression: LogicalExpression[66,102] operator="||"
      left: CallExpression[66,69]
        callee: Identifier[66,67] name="u"
      right: LogicalExpression[74,101] operator="&&"
        left: LogicalExpression[75,93] operator="||"
          left: BinaryExpression[75,82] operator="!=="
            left: Identifier[75,76] name="a"
            right: Identifier[81,82] name="b"
          right: BinaryExpression[86,93] operator="!=="
            left: Identifier[86,87] name="c"
            right: Identifier[92,93] name="d"
        right: CallExpression[98,101]
          callee: Identifier[98,99] name="z"
  body[3]: ExpressionStatement[104,130]
    expression: LogicalExpression[104,129] operator="||"
      left: CallExpression[104,107]
        callee: Identifier[104,105] name="u"
      right: LogicalExpression[112,128] operator="&&"
        left: BinaryExpression[112,121] operator="=="
          left: Identifier[112,113] name="x"
          right: Literal[117,121] raw="null"
        right: CallExpression[125,128]
          callee: Identifier[125,126] name="y"
  body[4]: ExpressionStatement[131,148]
    expression: LogicalExpression[131,147] operator="&&"
      left: BinaryExpression[131,140] operator="=="
        left: Identifier[131,132] name="x"
        right: Literal[136,140] raw="null"
      right: CallExpression[144,147]
        callee: Identifier[144,145] name="y"
```

## prints {"mode":"beautify"}: code

```
u() || (!a || b === c) && d();
u() && ((!a || b === c) && d());
u() || (a !== b || c !== d) && z();
u() || x == null && y();
x == null && y();
```

## prints {"mode":"minify"}: code

```
u()||(!a||b===c)&&d();u()&&((!a||b===c)&&d());u()||(a!==b||c!==d)&&z();u()||x==null&&y();x==null&&y();
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
u()||a&&b!==c||d(),u()&&(!a||b===c)&&d(),u()||(a!==b||c!==d)&&z(),u()||x==null&&y(),x??y();
```

## prints {"mode":"copy"}: code

```
u() || ((!a || b === c) && d());
u() && ((!a || b === c) && d());
u() || ((a !== b || c !== d) && z());
u() || (x == null && y());
x == null && y();

```
