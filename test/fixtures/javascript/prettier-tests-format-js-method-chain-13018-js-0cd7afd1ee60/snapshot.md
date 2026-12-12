## tokenizes: tokens

```
name[0,3] ([3,4] name[4,6] )[6,7] .[7,8] name[8,11] ([11,12] )[12,13] .[13,14] name[14,18] ([18,19] )[19,20] ;[20,21] name[22,25] ([25,26] +/-[26,27] name[27,28] )[28,29] .[29,30] name[30,33] ([33,34] )[34,35] .[35,36] name[36,40] ([40,41] )[41,42] ;[42,43] name[44,47] ([47,48] +/-[48,49] name[49,50] )[50,51] .[51,52] name[52,55] ([55,56] )[56,57] .[57,58] name[58,62] ([62,63] )[63,64] ;[64,65] name[66,69] ([69,70] !/~[70,71] name[71,72] )[72,73] .[73,74] name[74,77] ([77,78] )[78,79] .[79,80] name[80,84] ([84,85] )[85,86] ;[86,87] name[88,91] ([91,92] ++/--[92,94] name[94,95] )[95,96] .[96,97] name[97,100] ([100,101] )[101,102] .[102,103] name[103,107] ([107,108] )[108,109] ;[109,110] name[111,114] ([114,115] ++/--[115,117] name[117,118] )[118,119] .[119,120] name[120,123] ([123,124] )[124,125] .[125,126] name[126,130] ([130,131] )[131,132] ;[132,133] name[134,137] ([137,138] name[138,139] ++/--[139,141] )[141,142] .[142,143] name[143,146] ([146,147] )[147,148] .[148,149] name[149,153] ([153,154] )[154,155] ;[155,156] name[157,160] ([160,161] name[161,162] ++/--[162,164] )[164,165] .[165,166] name[166,169] ([169,170] )[170,171] .[171,172] name[172,176] ([176,177] )[177,178] ;[178,179] end=180
```

## parses: tree

```
Program[0,180] sourceType="module"
  body[0]: ExpressionStatement[0,21]
    expression: CallExpression[0,20]
      callee: MemberExpression[0,18]
        object: CallExpression[0,13]
          callee: MemberExpression[0,11]
            object: CallExpression[0,7]
              callee: Identifier[0,3] name="foo"
              arguments: Identifier[4,6] name="_a"
            property: Identifier[8,11] name="bar"
        property: Identifier[14,18] name="leet"
  body[1]: ExpressionStatement[22,43]
    expression: CallExpression[22,42]
      callee: MemberExpression[22,40]
        object: CallExpression[22,35]
          callee: MemberExpression[22,33]
            object: CallExpression[22,29]
              callee: Identifier[22,25] name="foo"
              arguments: UnaryExpression[26,28] prefix operator="-"
                argument: Identifier[27,28] name="a"
            property: Identifier[30,33] name="bar"
        property: Identifier[36,40] name="leet"
  body[2]: ExpressionStatement[44,65]
    expression: CallExpression[44,64]
      callee: MemberExpression[44,62]
        object: CallExpression[44,57]
          callee: MemberExpression[44,55]
            object: CallExpression[44,51]
              callee: Identifier[44,47] name="foo"
              arguments: UnaryExpression[48,50] prefix operator="+"
                argument: Identifier[49,50] name="a"
            property: Identifier[52,55] name="bar"
        property: Identifier[58,62] name="leet"
  body[3]: ExpressionStatement[66,87]
    expression: CallExpression[66,86]
      callee: MemberExpression[66,84]
        object: CallExpression[66,79]
          callee: MemberExpression[66,77]
            object: CallExpression[66,73]
              callee: Identifier[66,69] name="foo"
              arguments: UnaryExpression[70,72] prefix operator="~"
                argument: Identifier[71,72] name="a"
            property: Identifier[74,77] name="bar"
        property: Identifier[80,84] name="leet"
  body[4]: ExpressionStatement[88,110]
    expression: CallExpression[88,109]
      callee: MemberExpression[88,107]
        object: CallExpression[88,102]
          callee: MemberExpression[88,100]
            object: CallExpression[88,96]
              callee: Identifier[88,91] name="foo"
              arguments: UpdateExpression[92,95] prefix operator="++"
                argument: Identifier[94,95] name="a"
            property: Identifier[97,100] name="bar"
        property: Identifier[103,107] name="leet"
  body[5]: ExpressionStatement[111,133]
    expression: CallExpression[111,132]
      callee: MemberExpression[111,130]
        object: CallExpression[111,125]
          callee: MemberExpression[111,123]
            object: CallExpression[111,119]
              callee: Identifier[111,114] name="foo"
              arguments: UpdateExpression[115,118] prefix operator="--"
                argument: Identifier[117,118] name="a"
            property: Identifier[120,123] name="bar"
        property: Identifier[126,130] name="leet"
  body[6]: ExpressionStatement[134,156]
    expression: CallExpression[134,155]
      callee: MemberExpression[134,153]
        object: CallExpression[134,148]
          callee: MemberExpression[134,146]
            object: CallExpression[134,142]
              callee: Identifier[134,137] name="foo"
              arguments: UpdateExpression[138,141] operator="++"
                argument: Identifier[138,139] name="a"
            property: Identifier[143,146] name="bar"
        property: Identifier[149,153] name="leet"
  body[7]: ExpressionStatement[157,179]
    expression: CallExpression[157,178]
      callee: MemberExpression[157,176]
        object: CallExpression[157,171]
          callee: MemberExpression[157,169]
            object: CallExpression[157,165]
              callee: Identifier[157,160] name="foo"
              arguments: UpdateExpression[161,164] operator="--"
                argument: Identifier[161,162] name="a"
            property: Identifier[166,169] name="bar"
        property: Identifier[172,176] name="leet"
```

## prints {"mode":"beautify"}: code

```
foo(_a).bar().leet();
foo(-a).bar().leet();
foo(+a).bar().leet();
foo(~a).bar().leet();
foo(++a).bar().leet();
foo(--a).bar().leet();
foo(a++).bar().leet();
foo(a--).bar().leet();
```

## prints {"mode":"minify"}: code

```
foo(_a).bar().leet();foo(-a).bar().leet();foo(+a).bar().leet();foo(~a).bar().leet();foo(++a).bar().leet();foo(--a).bar().leet();foo(a++).bar().leet();foo(a--).bar().leet();
```

## prints {"mode":"copy"}: code

```
foo(_a).bar().leet();
foo(-a).bar().leet();
foo(+a).bar().leet();
foo(~a).bar().leet();
foo(++a).bar().leet();
foo(--a).bar().leet();
foo(a++).bar().leet();
foo(a--).bar().leet();

```
