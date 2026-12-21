## tokenizes: tokens

```
name[0,1] ([1,2] [[2,3] ][3,4] [[4,5] +/-[5,6] num[6,7] ][7,8] )[8,9] ;[9,10] name[10,11] ([11,12] [[12,13] ][13,14] [[14,15] num[15,16] ][16,17] )[17,18] ;[18,19] name[19,20] ([20,21] [[21,22] name[22,23] ([23,24] )[24,25] ,[25,26] num[27,28] ,[28,29] name[30,31] ([31,32] )[32,33] ][33,34] [[34,35] +/-[35,36] num[36,37] ][37,38] )[38,39] ;[39,40] name[40,41] ([41,42] [[42,43] ][43,44] .[44,45] name[45,52] )[52,53] ;[53,54] name[54,55] ([55,56] [[56,57] ][57,58] [[58,59] string[59,68|60,67]="invalid" ][68,69] )[69,70] ;[70,71] name[71,72] ([72,73] [[73,74] ][74,75] .[75,76] name[76,80] )[80,81] ;[81,82] name[82,83] ([83,84] [[84,85] name[85,86] ([86,87] )[87,88] ,[88,89] num[90,91] ][91,92] .[92,93] name[93,97] )[97,98] ;[98,99] name[99,100] ([100,101] [[101,102] name[102,103] ([103,104] )[104,105] ,[105,106] num[107,108] ][108,109] .[109,110] name[110,114] ([114,115] )[115,116] )[116,117] ;[117,118] name[118,119] ([119,120] [[120,121] ][121,122] .[122,123] name[123,132] )[132,133] ;[133,134] name[134,135] ([135,136] [[136,137] name[137,138] ([138,139] )[139,140] ][140,141] .[141,142] name[142,151] )[151,152] ;[152,153] name[153,154] ([154,155] [[155,156] ][156,157] .[157,158] name[158,174] )[174,175] ;[175,176] end=177
```

## parses: tree

```
Program[0,177] sourceType="module"
  body[0]: ExpressionStatement[0,10]
    expression: CallExpression[0,9]
      callee: Identifier[0,1] name="f"
      arguments: MemberExpression[2,8] computed
        object: ArrayExpression[2,4]
        property: UnaryExpression[5,7] prefix operator="-"
          argument: Literal[6,7] value=1 raw="1"
  body[1]: ExpressionStatement[10,19]
    expression: CallExpression[10,18]
      callee: Identifier[10,11] name="f"
      arguments: MemberExpression[12,17] computed
        object: ArrayExpression[12,14]
        property: Literal[15,16] value=1 raw="1"
  body[2]: ExpressionStatement[19,40]
    expression: CallExpression[19,39]
      callee: Identifier[19,20] name="f"
      arguments: MemberExpression[21,38] computed
        object: ArrayExpression[21,34]
          elements[0]: CallExpression[22,25]
            callee: Identifier[22,23] name="x"
          elements[1]: Literal[27,28] value=2 raw="2"
          elements[2]: CallExpression[30,33]
            callee: Identifier[30,31] name="y"
        property: UnaryExpression[35,37] prefix operator="-"
          argument: Literal[36,37] value=1 raw="1"
  body[3]: ExpressionStatement[40,54]
    expression: CallExpression[40,53]
      callee: Identifier[40,41] name="f"
      arguments: MemberExpression[42,52]
        object: ArrayExpression[42,44]
        property: Identifier[45,52] name="invalid"
  body[4]: ExpressionStatement[54,71]
    expression: CallExpression[54,70]
      callee: Identifier[54,55] name="f"
      arguments: MemberExpression[56,69] computed
        object: ArrayExpression[56,58]
        property: Literal[59,68] value="invalid" raw="\"invalid\""
  body[5]: ExpressionStatement[71,82]
    expression: CallExpression[71,81]
      callee: Identifier[71,72] name="f"
      arguments: MemberExpression[73,80]
        object: ArrayExpression[73,75]
        property: Identifier[76,80] name="push"
  body[6]: ExpressionStatement[82,99]
    expression: CallExpression[82,98]
      callee: Identifier[82,83] name="f"
      arguments: MemberExpression[84,97]
        object: ArrayExpression[84,92]
          elements[0]: CallExpression[85,88]
            callee: Identifier[85,86] name="x"
          elements[1]: Literal[90,91] value=1 raw="1"
        property: Identifier[93,97] name="push"
  body[7]: ExpressionStatement[99,118]
    expression: CallExpression[99,117]
      callee: Identifier[99,100] name="f"
      arguments: CallExpression[101,116]
        callee: MemberExpression[101,114]
          object: ArrayExpression[101,109]
            elements[0]: CallExpression[102,105]
              callee: Identifier[102,103] name="x"
            elements[1]: Literal[107,108] value=1 raw="1"
          property: Identifier[110,114] name="push"
  body[8]: ExpressionStatement[118,134]
    expression: CallExpression[118,133]
      callee: Identifier[118,119] name="f"
      arguments: MemberExpression[120,132]
        object: ArrayExpression[120,122]
        property: Identifier[123,132] name="__proto__"
  body[9]: ExpressionStatement[134,153]
    expression: CallExpression[134,152]
      callee: Identifier[134,135] name="f"
      arguments: MemberExpression[136,151]
        object: ArrayExpression[136,141]
          elements: CallExpression[137,140]
            callee: Identifier[137,138] name="g"
        property: Identifier[142,151] name="__proto__"
  body[10]: ExpressionStatement[153,176]
    expression: CallExpression[153,175]
      callee: Identifier[153,154] name="f"
      arguments: MemberExpression[155,174]
        object: ArrayExpression[155,157]
        property: Identifier[158,174] name="__lookupGetter__"
```

## prints {"mode":"beautify"}: code

```
f([][-1]);
f([][1]);
f([x(), 2, y()][-1]);
f([].invalid);
f([]["invalid"]);
f([].push);
f([x(), 1].push);
f([x(), 1].push());
f([].__proto__);
f([g()].__proto__);
f([].__lookupGetter__);
```

## prints {"mode":"minify"}: code

```
f([][-1]);f([][1]);f([x(),2,y()][-1]);f([].invalid);f([]["invalid"]);f([].push);f([x(),1].push);f([x(),1].push());f([].__proto__);f([g()].__proto__);f([].__lookupGetter__);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
f(void 0),f(void 0),f((x(),void y())),f(void 0),f(void 0),f([].push),f([x()].push),f([x(),1].push()),f([].__proto__),f([g()].__proto__),f([].__lookupGetter__);
```

## prints {"mode":"copy"}: code

```
f([][-1]);f([][1]);f([x(), 2, y()][-1]);f([].invalid);f([]["invalid"]);f([].push);f([x(), 1].push);f([x(), 1].push());f([].__proto__);f([g()].__proto__);f([].__lookupGetter__);

```
