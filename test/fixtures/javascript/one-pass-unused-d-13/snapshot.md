## tokenizes: tokens

```
([0,1] !/~[1,2] name[2,3] &&[4,6] !/~[7,8] name[8,9] &&[10,12] !/~[13,14] name[14,15] &&[16,18] !/~[19,20] name[20,21] &&[22,24] !/~[25,26] name[26,27] )[27,28] ||[29,31] name[32,33] ([33,34] )[34,35] ;[35,36] ([37,38] !/~[38,39] name[39,40] ||[41,43] !/~[44,45] name[45,46] ||[47,49] !/~[50,51] name[51,52] )[52,53] &&[54,56] ([57,58] name[58,59] ([59,60] )[60,61] ||[62,64] name[65,66] ([66,67] )[67,68] )[68,69] ;[69,70] ([71,72] !/~[72,73] name[73,74] ||[75,77] name[78,79] ==/!=/===/!==[80,83] name[84,85] ||[86,88] !/~[89,90] name[90,91] )[91,92] &&[93,95] name[96,97] ([97,98] )[98,99] ;[99,100] ([101,102] !/~[102,103] name[103,104] &&[105,107] name[108,109] &&[110,112] !/~[113,114] name[114,115] )[115,116] ||[117,119] name[120,121] ([121,122] )[122,123] ;[123,124] name[125,126] =[127,128] ([129,130] !/~[130,131] name[131,132] &&[133,135] !/~[136,137] name[137,138] &&[139,141] !/~[142,143] name[143,144] )[144,145] ||[146,148] name[149,150] ([150,151] )[151,152] ;[152,153] end=154
```

## parses: tree

```
Program[0,154] sourceType="module"
  body[0]: ExpressionStatement[0,36]
    expression: LogicalExpression[0,35] operator="||"
      left: LogicalExpression[1,27] operator="&&"
        left: LogicalExpression[1,21] operator="&&"
          left: LogicalExpression[1,15] operator="&&"
            left: LogicalExpression[1,9] operator="&&"
              left: UnaryExpression[1,3] prefix operator="!"
                argument: Identifier[2,3] name="a"
              right: UnaryExpression[7,9] prefix operator="!"
                argument: Identifier[8,9] name="b"
            right: UnaryExpression[13,15] prefix operator="!"
              argument: Identifier[14,15] name="c"
          right: UnaryExpression[19,21] prefix operator="!"
            argument: Identifier[20,21] name="d"
        right: UnaryExpression[25,27] prefix operator="!"
          argument: Identifier[26,27] name="e"
      right: CallExpression[32,35]
        callee: Identifier[32,33] name="f"
  body[1]: ExpressionStatement[37,70]
    expression: LogicalExpression[37,69] operator="&&"
      left: LogicalExpression[38,52] operator="||"
        left: LogicalExpression[38,46] operator="||"
          left: UnaryExpression[38,40] prefix operator="!"
            argument: Identifier[39,40] name="a"
          right: UnaryExpression[44,46] prefix operator="!"
            argument: Identifier[45,46] name="b"
        right: UnaryExpression[50,52] prefix operator="!"
          argument: Identifier[51,52] name="c"
      right: LogicalExpression[58,68] operator="||"
        left: CallExpression[58,61]
          callee: Identifier[58,59] name="d"
        right: CallExpression[65,68]
          callee: Identifier[65,66] name="e"
  body[2]: ExpressionStatement[71,100]
    expression: LogicalExpression[71,99] operator="&&"
      left: LogicalExpression[72,91] operator="||"
        left: LogicalExpression[72,85] operator="||"
          left: UnaryExpression[72,74] prefix operator="!"
            argument: Identifier[73,74] name="a"
          right: BinaryExpression[78,85] operator="==="
            left: Identifier[78,79] name="b"
            right: Identifier[84,85] name="c"
        right: UnaryExpression[89,91] prefix operator="!"
          argument: Identifier[90,91] name="d"
      right: CallExpression[96,99]
        callee: Identifier[96,97] name="e"
  body[3]: ExpressionStatement[101,124]
    expression: LogicalExpression[101,123] operator="||"
      left: LogicalExpression[102,115] operator="&&"
        left: LogicalExpression[102,109] operator="&&"
          left: UnaryExpression[102,104] prefix operator="!"
            argument: Identifier[103,104] name="a"
          right: Identifier[108,109] name="x"
        right: UnaryExpression[113,115] prefix operator="!"
          argument: Identifier[114,115] name="c"
      right: CallExpression[120,123]
        callee: Identifier[120,121] name="f"
  body[4]: ExpressionStatement[125,153]
    expression: AssignmentExpression[125,152] operator="="
      left: Identifier[125,126] name="x"
      right: LogicalExpression[129,152] operator="||"
        left: LogicalExpression[130,144] operator="&&"
          left: LogicalExpression[130,138] operator="&&"
            left: UnaryExpression[130,132] prefix operator="!"
              argument: Identifier[131,132] name="a"
            right: UnaryExpression[136,138] prefix operator="!"
              argument: Identifier[137,138] name="b"
          right: UnaryExpression[142,144] prefix operator="!"
            argument: Identifier[143,144] name="c"
        right: CallExpression[149,152]
          callee: Identifier[149,150] name="f"
```

## prints {"mode":"beautify"}: code

```
!a && !b && !c && !d && !e || f();
(!a || !b || !c) && (d() || e());
(!a || b === c || !d) && e();
!a && x && !c || f();
x = !a && !b && !c || f();
```

## prints {"mode":"minify"}: code

```
!a&&!b&&!c&&!d&&!e||f();(!a||!b||!c)&&(d()||e());(!a||b===c||!d)&&e();!a&&x&&!c||f();x=!a&&!b&&!c||f();
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
(a||b||c||d||e)&&f(),a&&b&&c||d()||e(),a&&b!==c&&d||e(),!a&&x&&!c||f(),x=!a&&!b&&!c||f();
```

## prints {"mode":"copy"}: code

```
(!a && !b && !c && !d && !e) || f();
(!a || !b || !c) && (d() || e());
(!a || b === c || !d) && e();
(!a && x && !c) || f();
x = (!a && !b && !c) || f();

```
