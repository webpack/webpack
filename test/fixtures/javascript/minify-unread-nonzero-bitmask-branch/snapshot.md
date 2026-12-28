## tokenizes: tokens

```
name[0,4] ([4,5] num[5,6] |[7,8] name[9,10] ([10,11] )[11,12] ?[13,14] num[15,16] &[17,18] name[19,20] ([20,21] )[21,22] :[23,24] num[25,26] ^[27,28] name[29,30] ([30,31] )[31,32] )[32,33] ;[33,34] name[43,47] ([47,48] num[48,49] |[50,51] name[52,53] ([53,54] )[54,55] ?[56,57] num[58,59] &[60,61] name[62,63] ([63,64] )[64,65] :[66,67] num[68,69] )[69,70] ;[70,71] name[80,84] ([84,85] num[85,86] |[87,88] name[89,90] ([90,91] )[91,92] ?[93,94] num[95,96] :[97,98] num[99,100] ^[101,102] name[103,104] ([104,105] )[105,106] )[106,107] ;[107,108] name[117,121] ([121,122] num[122,123] |[124,125] name[126,127] ([127,128] )[128,129] ?[130,131] num[132,133] :[134,135] num[136,137] )[137,138] ;[138,139] name[148,152] ([152,153] num[153,154] ?[155,156] num[157,158] &[159,160] name[161,162] ([162,163] )[163,164] :[165,166] num[167,168] ^[169,170] name[171,172] ([172,173] )[173,174] )[174,175] ;[175,176] name[185,189] ([189,190] num[190,191] ?[192,193] num[194,195] &[196,197] name[198,199] ([199,200] )[200,201] :[202,203] num[204,205] )[205,206] ;[206,207] name[216,220] ([220,221] num[221,222] ?[223,224] num[225,226] :[227,228] num[229,230] ^[231,232] name[233,234] ([234,235] )[235,236] )[236,237] ;[237,238] name[247,251] ([251,252] num[252,253] ?[254,255] num[256,257] :[258,259] num[260,261] )[261,262] ;[262,263] end=264
```

## parses: tree

```
Program[0,264] sourceType="module"
  body[0]: ExpressionStatement[0,34]
    expression: CallExpression[0,33]
      callee: Identifier[0,4] name="pure"
      arguments: ConditionalExpression[5,32]
        test: BinaryExpression[5,12] operator="|"
          left: Literal[5,6] value=1 raw="1"
          right: CallExpression[9,12]
            callee: Identifier[9,10] name="a"
        consequent: BinaryExpression[15,22] operator="&"
          left: Literal[15,16] value=2 raw="2"
          right: CallExpression[19,22]
            callee: Identifier[19,20] name="b"
        alternate: BinaryExpression[25,32] operator="^"
          left: Literal[25,26] value=7 raw="7"
          right: CallExpression[29,32]
            callee: Identifier[29,30] name="c"
  body[1]: ExpressionStatement[43,71]
    expression: CallExpression[43,70]
      callee: Identifier[43,47] name="pure"
      arguments: ConditionalExpression[48,69]
        test: BinaryExpression[48,55] operator="|"
          left: Literal[48,49] value=1 raw="1"
          right: CallExpression[52,55]
            callee: Identifier[52,53] name="a"
        consequent: BinaryExpression[58,65] operator="&"
          left: Literal[58,59] value=2 raw="2"
          right: CallExpression[62,65]
            callee: Identifier[62,63] name="b"
        alternate: Literal[68,69] value=5 raw="5"
  body[2]: ExpressionStatement[80,108]
    expression: CallExpression[80,107]
      callee: Identifier[80,84] name="pure"
      arguments: ConditionalExpression[85,106]
        test: BinaryExpression[85,92] operator="|"
          left: Literal[85,86] value=1 raw="1"
          right: CallExpression[89,92]
            callee: Identifier[89,90] name="a"
        consequent: Literal[95,96] value=4 raw="4"
        alternate: BinaryExpression[99,106] operator="^"
          left: Literal[99,100] value=7 raw="7"
          right: CallExpression[103,106]
            callee: Identifier[103,104] name="c"
  body[3]: ExpressionStatement[117,139]
    expression: CallExpression[117,138]
      callee: Identifier[117,121] name="pure"
      arguments: ConditionalExpression[122,137]
        test: BinaryExpression[122,129] operator="|"
          left: Literal[122,123] value=1 raw="1"
          right: CallExpression[126,129]
            callee: Identifier[126,127] name="a"
        consequent: Literal[132,133] value=4 raw="4"
        alternate: Literal[136,137] value=5 raw="5"
  body[4]: ExpressionStatement[148,176]
    expression: CallExpression[148,175]
      callee: Identifier[148,152] name="pure"
      arguments: ConditionalExpression[153,174]
        test: Literal[153,154] value=3 raw="3"
        consequent: BinaryExpression[157,164] operator="&"
          left: Literal[157,158] value=2 raw="2"
          right: CallExpression[161,164]
            callee: Identifier[161,162] name="b"
        alternate: BinaryExpression[167,174] operator="^"
          left: Literal[167,168] value=7 raw="7"
          right: CallExpression[171,174]
            callee: Identifier[171,172] name="c"
  body[5]: ExpressionStatement[185,207]
    expression: CallExpression[185,206]
      callee: Identifier[185,189] name="pure"
      arguments: ConditionalExpression[190,205]
        test: Literal[190,191] value=3 raw="3"
        consequent: BinaryExpression[194,201] operator="&"
          left: Literal[194,195] value=2 raw="2"
          right: CallExpression[198,201]
            callee: Identifier[198,199] name="b"
        alternate: Literal[204,205] value=5 raw="5"
  body[6]: ExpressionStatement[216,238]
    expression: CallExpression[216,237]
      callee: Identifier[216,220] name="pure"
      arguments: ConditionalExpression[221,236]
        test: Literal[221,222] value=3 raw="3"
        consequent: Literal[225,226] value=4 raw="4"
        alternate: BinaryExpression[229,236] operator="^"
          left: Literal[229,230] value=7 raw="7"
          right: CallExpression[233,236]
            callee: Identifier[233,234] name="c"
  body[7]: ExpressionStatement[247,263]
    expression: CallExpression[247,262]
      callee: Identifier[247,251] name="pure"
      arguments: ConditionalExpression[252,261]
        test: Literal[252,253] value=3 raw="3"
        consequent: Literal[256,257] value=4 raw="4"
        alternate: Literal[260,261] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
pure(1 | a() ? 2 & b() : 7 ^ c());
pure(1 | a() ? 2 & b() : 5);
pure(1 | a() ? 4 : 7 ^ c());
pure(1 | a() ? 4 : 5);
pure(3 ? 2 & b() : 7 ^ c());
pure(3 ? 2 & b() : 5);
pure(3 ? 4 : 7 ^ c());
pure(3 ? 4 : 5);
```

## prints {"mode":"minify"}: code

```
pure(1|a()?2&b():7^c());pure(1|a()?2&b():5);pure(1|a()?4:7^c());pure(1|a()?4:5);pure(3?2&b():7^c());pure(3?2&b():5);pure(3?4:7^c());pure(3?4:5);
```

## prints {"mode":"minify","compress":{"defaults":false,"expression":true,"pure_funcs":["pure"],"side_effects":true},"mangle":false}: code

```
1|a(),2&b();1|a(),2&b();1|a();1|a();2&b();2&b();
```

## prints {"mode":"minify","compress":{"pure_funcs":["pure"],"side_effects":false},"mangle":false}: code

```
pure(1|a()?2&b():7^c()),pure(1|a()?2&b():5),pure(1|a()?4:7^c()),pure(1|a()?4:5),pure(2&b()),pure(2&b()),pure(4),pure(4);
```

## prints {"mode":"copy"}: code

```
pure(1 | a() ? 2 & b() : 7 ^ c());
        pure(1 | a() ? 2 & b() : 5);
        pure(1 | a() ? 4 : 7 ^ c());
        pure(1 | a() ? 4 : 5);
        pure(3 ? 2 & b() : 7 ^ c());
        pure(3 ? 2 & b() : 5);
        pure(3 ? 4 : 7 ^ c());
        pure(3 ? 4 : 5);

```
