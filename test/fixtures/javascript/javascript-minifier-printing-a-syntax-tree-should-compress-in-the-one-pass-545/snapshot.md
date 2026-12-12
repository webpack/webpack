## tokenizes: tokens

```
name[0,1] =[1,2] ([2,3] name[3,4] ?[4,5] name[5,6] :[6,7] num[7,8] )[8,9] &&[9,11] name[11,12] ;[12,13] name[13,14] =[14,15] name[15,16] ?[16,17] name[17,18] :[18,19] num[19,20] ;[20,21] ([21,22] name[22,23] ?[23,24] name[24,25] :[25,26] {[26,27] }[27,28] )[28,29] &&[29,31] name[31,32] ([32,33] )[33,34] ;[34,35] ([35,36] name[36,37] ?[37,38] name[38,39] :[39,40] void[40,44] num[45,46] )[46,47] &&[47,49] name[49,50] ([50,51] )[51,52] ;[52,53] ([53,54] name[54,55] ?[55,56] [[56,57] ][57,58] :[58,59] name[59,60] )[60,61] &&[61,63] name[63,64] ([64,65] )[65,66] ;[66,67] ([67,68] name[68,69] ?[69,70] num[70,71] :[71,72] num[72,73] )[73,74] &&[74,76] name[76,77] ([77,78] )[78,79] ;[79,80] ([80,81] name[81,82] ?[82,83] num[83,85]=0n :[85,86] name[86,87] )[87,88] &&[88,90] name[90,91] ([91,92] )[92,93] ;[93,94] ([94,95] name[95,96] ?[96,97] name[97,98] ||[98,100] name[100,101] :[101,102] num[102,103] )[103,104] &&[104,106] name[106,107] ([107,108] )[108,109] ;[109,110] ([110,111] name[111,112] ?[112,113] name[113,114] :[114,115] name[115,116] ([116,117] )[117,118] )[118,119] &&[119,121] name[121,122] ([122,123] )[123,124] end=124
```

## parses: tree

```
Program[0,124] sourceType="module"
  body[0]: ExpressionStatement[0,13]
    expression: AssignmentExpression[0,12] operator="="
      left: Identifier[0,1] name="a"
      right: LogicalExpression[2,12] operator="&&"
        left: ConditionalExpression[3,8]
          test: Identifier[3,4] name="x"
          consequent: Identifier[5,6] name="y"
          alternate: Literal[7,8] value=0 raw="0"
        right: Identifier[11,12] name="z"
  body[1]: ExpressionStatement[13,21]
    expression: AssignmentExpression[13,20] operator="="
      left: Identifier[13,14] name="a"
      right: ConditionalExpression[15,20]
        test: Identifier[15,16] name="x"
        consequent: Identifier[17,18] name="y"
        alternate: Literal[19,20] value=0 raw="0"
  body[2]: ExpressionStatement[21,35]
    expression: LogicalExpression[21,34] operator="&&"
      left: ConditionalExpression[22,28]
        test: Identifier[22,23] name="x"
        consequent: Identifier[24,25] name="y"
        alternate: ObjectExpression[26,28]
      right: CallExpression[31,34]
        callee: Identifier[31,32] name="f"
  body[3]: ExpressionStatement[35,53]
    expression: LogicalExpression[35,52] operator="&&"
      left: ConditionalExpression[36,46]
        test: Identifier[36,37] name="x"
        consequent: Identifier[38,39] name="y"
        alternate: UnaryExpression[40,46] prefix operator="void"
          argument: Literal[45,46] value=0 raw="0"
      right: CallExpression[49,52]
        callee: Identifier[49,50] name="f"
  body[4]: ExpressionStatement[53,67]
    expression: LogicalExpression[53,66] operator="&&"
      left: ConditionalExpression[54,60]
        test: Identifier[54,55] name="x"
        consequent: ArrayExpression[56,58]
        alternate: Identifier[59,60] name="y"
      right: CallExpression[63,66]
        callee: Identifier[63,64] name="f"
  body[5]: ExpressionStatement[67,80]
    expression: LogicalExpression[67,79] operator="&&"
      left: ConditionalExpression[68,73]
        test: Identifier[68,69] name="x"
        consequent: Literal[70,71] value=0 raw="0"
        alternate: Literal[72,73] value=0 raw="0"
      right: CallExpression[76,79]
        callee: Identifier[76,77] name="f"
  body[6]: ExpressionStatement[80,94]
    expression: LogicalExpression[80,93] operator="&&"
      left: ConditionalExpression[81,87]
        test: Identifier[81,82] name="x"
        consequent: Literal[83,85] value=0n raw="0n"
        alternate: Identifier[86,87] name="y"
      right: CallExpression[90,93]
        callee: Identifier[90,91] name="f"
  body[7]: ExpressionStatement[94,110]
    expression: LogicalExpression[94,109] operator="&&"
      left: ConditionalExpression[95,103]
        test: Identifier[95,96] name="c"
        consequent: LogicalExpression[97,101] operator="||"
          left: Identifier[97,98] name="a"
          right: Identifier[100,101] name="b"
        alternate: Literal[102,103] value=0 raw="0"
      right: CallExpression[106,109]
        callee: Identifier[106,107] name="f"
  body[8]: ExpressionStatement[110,124]
    expression: LogicalExpression[110,124] operator="&&"
      left: ConditionalExpression[111,118]
        test: Identifier[111,112] name="x"
        consequent: Identifier[113,114] name="y"
        alternate: CallExpression[115,118]
          callee: Identifier[115,116] name="g"
      right: CallExpression[121,124]
        callee: Identifier[121,122] name="f"
```

## prints {"mode":"beautify"}: code

```
a = (x ? y : 0) && z;
a = x ? y : 0;
(x ? y : {}) && f();
(x ? y : void 0) && f();
(x ? [] : y) && f();
(x ? 0 : 0) && f();
(x ? 0n : y) && f();
(c ? a || b : 0) && f();
(x ? y : g()) && f();
```

## prints {"mode":"minify"}: code

```
a=(x?y:0)&&z;a=x?y:0;(x?y:{})&&f();(x?y:void 0)&&f();(x?[]:y)&&f();(x?0:0)&&f();(x?0n:y)&&f();(c?a||b:0)&&f();(x?y:g())&&f();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
a=(x?y:0)&&z,a=x?y:0,(x?y:{})&&f(),(x?y:void 0)&&f(),(x?[]:y)&&f(),x,(x?0n:y)&&f(),(c?a||b:0)&&f(),(x?y:g())&&f();
```

## prints {"mode":"copy"}: code

```
a=(x?y:0)&&z;a=x?y:0;(x?y:{})&&f();(x?y:void 0)&&f();(x?[]:y)&&f();(x?0:0)&&f();(x?0n:y)&&f();(c?a||b:0)&&f();(x?y:g())&&f()
```
