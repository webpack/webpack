## tokenizes: tokens

```
comment[0,16|2,16|0,2]// name[17,18] ([18,19] [[19,20] ][20,21] [[21,22] +/-[22,23] num[23,24] ][24,25] )[25,26] ;[26,27] name[28,29] ([29,30] [[30,31] ][31,32] [[32,33] num[33,34] ][34,35] )[35,36] ;[36,37] name[38,39] ([39,40] [[40,41] ][41,42] [[42,43] [[43,44] ][44,45] ][45,46] )[46,47] ;[47,48] name[49,50] ([50,51] [[51,52] ][52,53] [[53,54] num[54,55] +/-[55,56] [[56,57] ][57,58] ][58,59] )[59,60] ;[60,61] name[63,64] ([64,65] [[65,66] name[66,67] ([67,68] )[68,69] ,[69,70] num[71,72] ,[72,73] string[74,77|75,76]="a" ,[77,78] num[79,80] +/-[80,81] num[81,82] ,[82,83] name[84,85] ([85,86] )[86,87] ][87,88] [[88,89] +/-[89,90] num[90,91] ][91,92] )[92,93] ;[93,94] name[95,96] ([96,97] [[97,98] name[98,99] ([99,100] )[100,101] ,[101,102] num[103,104] ,[104,105] string[106,109|107,108]="a" ,[109,110] num[111,112] +/-[112,113] num[113,114] ,[114,115] name[116,117] ([117,118] )[118,119] ][119,120] [[120,121] num[121,123] ][123,124] )[124,125] ;[125,126] comment[128,147|130,147|128,130]// name[148,149] ([149,150] [[150,151] ][151,152] .[152,153] name[153,160] )[160,161] ;[161,162] name[163,164] ([164,165] [[165,166] ][166,167] [[167,168] string[168,177|169,176]="invalid" ][177,178] )[178,179] ;[179,180] name[182,183] ([183,184] [[184,185] name[185,186] ([186,187] )[187,188] ,[188,189] num[190,191] ,[191,192] string[193,196|194,195]="a" ,[196,197] num[198,199] +/-[199,200] num[200,201] ,[201,202] name[203,204] ([204,205] )[205,206] ][206,207] .[207,208] name[208,215] )[215,216] ;[216,217] name[218,219] ([219,220] [[220,221] name[221,222] ([222,223] )[223,224] ,[224,225] num[226,227] ,[227,228] string[229,232|230,231]="a" ,[232,233] num[234,235] +/-[235,236] num[236,237] ,[237,238] name[239,240] ([240,241] )[241,242] ][242,243] [[243,244] string[244,253|245,252]="invalid" ][253,254] )[254,255] ;[255,256] comment[258,275|260,275|258,260]// name[276,277] ([277,278] [[278,279] ][279,280] .[280,281] name[281,285] )[285,286] ;[286,287] name[288,289] ([289,290] [[290,291] ][291,292] [[292,293] string[293,299|294,298]="push" ][299,300] )[300,301] ;[301,302] name[304,305] ([305,306] [[306,307] name[307,308] ([308,309] )[309,310] ,[310,311] num[312,313] ,[313,314] string[315,318|316,317]="a" ,[318,319] num[320,321] +/-[321,322] num[322,323] ,[323,324] name[325,326] ([326,327] )[327,328] ][328,329] .[329,330] name[330,334] )[334,335] ;[335,336] name[337,338] ([338,339] [[339,340] name[340,341] ([341,342] )[342,343] ,[343,344] num[345,346] ,[346,347] string[348,351|349,350]="a" ,[351,352] num[353,354] +/-[354,355] num[355,356] ,[356,357] name[358,359] ([359,360] )[360,361] ][361,362] [[362,363] string[363,369|364,368]="push" ][369,370] )[370,371] ;[371,372] end=373
```

## parses: tree

```
Program[0,373] sourceType="module"
  body[0]: ExpressionStatement[17,27]
    expression: CallExpression[17,26]
      callee: Identifier[17,18] name="f"
      arguments: MemberExpression[19,25] computed
        object: ArrayExpression[19,21]
        property: UnaryExpression[22,24] prefix operator="-"
          argument: Literal[23,24] value=1 raw="1"
  body[1]: ExpressionStatement[28,37]
    expression: CallExpression[28,36]
      callee: Identifier[28,29] name="f"
      arguments: MemberExpression[30,35] computed
        object: ArrayExpression[30,32]
        property: Literal[33,34] value=1 raw="1"
  body[2]: ExpressionStatement[38,48]
    expression: CallExpression[38,47]
      callee: Identifier[38,39] name="f"
      arguments: MemberExpression[40,46] computed
        object: ArrayExpression[40,42]
        property: ArrayExpression[43,45]
  body[3]: ExpressionStatement[49,61]
    expression: CallExpression[49,60]
      callee: Identifier[49,50] name="f"
      arguments: MemberExpression[51,59] computed
        object: ArrayExpression[51,53]
        property: BinaryExpression[54,58] operator="+"
          left: Literal[54,55] value=0 raw="0"
          right: ArrayExpression[56,58]
  body[4]: ExpressionStatement[63,94]
    expression: CallExpression[63,93]
      callee: Identifier[63,64] name="f"
      arguments: MemberExpression[65,92] computed
        object: ArrayExpression[65,88]
          elements[0]: CallExpression[66,69]
            callee: Identifier[66,67] name="x"
          elements[1]: Literal[71,72] value=2 raw="2"
          elements[2]: Literal[74,77] value="a" raw="'a'"
          elements[3]: BinaryExpression[79,82] operator="+"
            left: Literal[79,80] value=1 raw="1"
            right: Literal[81,82] value=1 raw="1"
          elements[4]: CallExpression[84,87]
            callee: Identifier[84,85] name="y"
        property: UnaryExpression[89,91] prefix operator="-"
          argument: Literal[90,91] value=1 raw="1"
  body[5]: ExpressionStatement[95,126]
    expression: CallExpression[95,125]
      callee: Identifier[95,96] name="f"
      arguments: MemberExpression[97,124] computed
        object: ArrayExpression[97,120]
          elements[0]: CallExpression[98,101]
            callee: Identifier[98,99] name="x"
          elements[1]: Literal[103,104] value=2 raw="2"
          elements[2]: Literal[106,109] value="a" raw="'a'"
          elements[3]: BinaryExpression[111,114] operator="+"
            left: Literal[111,112] value=1 raw="1"
            right: Literal[113,114] value=1 raw="1"
          elements[4]: CallExpression[116,119]
            callee: Identifier[116,117] name="y"
        property: Literal[121,123] value=10 raw="10"
  body[6]: ExpressionStatement[148,162]
    expression: CallExpression[148,161]
      callee: Identifier[148,149] name="f"
      arguments: MemberExpression[150,160]
        object: ArrayExpression[150,152]
        property: Identifier[153,160] name="invalid"
  body[7]: ExpressionStatement[163,180]
    expression: CallExpression[163,179]
      callee: Identifier[163,164] name="f"
      arguments: MemberExpression[165,178] computed
        object: ArrayExpression[165,167]
        property: Literal[168,177] value="invalid" raw="\"invalid\""
  body[8]: ExpressionStatement[182,217]
    expression: CallExpression[182,216]
      callee: Identifier[182,183] name="f"
      arguments: MemberExpression[184,215]
        object: ArrayExpression[184,207]
          elements[0]: CallExpression[185,188]
            callee: Identifier[185,186] name="x"
          elements[1]: Literal[190,191] value=2 raw="2"
          elements[2]: Literal[193,196] value="a" raw="'a'"
          elements[3]: BinaryExpression[198,201] operator="+"
            left: Literal[198,199] value=1 raw="1"
            right: Literal[200,201] value=1 raw="1"
          elements[4]: CallExpression[203,206]
            callee: Identifier[203,204] name="y"
        property: Identifier[208,215] name="invalid"
  body[9]: ExpressionStatement[218,256]
    expression: CallExpression[218,255]
      callee: Identifier[218,219] name="f"
      arguments: MemberExpression[220,254] computed
        object: ArrayExpression[220,243]
          elements[0]: CallExpression[221,224]
            callee: Identifier[221,222] name="x"
          elements[1]: Literal[226,227] value=2 raw="2"
          elements[2]: Literal[229,232] value="a" raw="'a'"
          elements[3]: BinaryExpression[234,237] operator="+"
            left: Literal[234,235] value=1 raw="1"
            right: Literal[236,237] value=1 raw="1"
          elements[4]: CallExpression[239,242]
            callee: Identifier[239,240] name="y"
        property: Literal[244,253] value="invalid" raw="\"invalid\""
  body[10]: ExpressionStatement[276,287]
    expression: CallExpression[276,286]
      callee: Identifier[276,277] name="f"
      arguments: MemberExpression[278,285]
        object: ArrayExpression[278,280]
        property: Identifier[281,285] name="push"
  body[11]: ExpressionStatement[288,302]
    expression: CallExpression[288,301]
      callee: Identifier[288,289] name="f"
      arguments: MemberExpression[290,300] computed
        object: ArrayExpression[290,292]
        property: Literal[293,299] value="push" raw="\"push\""
  body[12]: ExpressionStatement[304,336]
    expression: CallExpression[304,335]
      callee: Identifier[304,305] name="f"
      arguments: MemberExpression[306,334]
        object: ArrayExpression[306,329]
          elements[0]: CallExpression[307,310]
            callee: Identifier[307,308] name="x"
          elements[1]: Literal[312,313] value=2 raw="2"
          elements[2]: Literal[315,318] value="a" raw="'a'"
          elements[3]: BinaryExpression[320,323] operator="+"
            left: Literal[320,321] value=1 raw="1"
            right: Literal[322,323] value=1 raw="1"
          elements[4]: CallExpression[325,328]
            callee: Identifier[325,326] name="y"
        property: Identifier[330,334] name="push"
  body[13]: ExpressionStatement[337,372]
    expression: CallExpression[337,371]
      callee: Identifier[337,338] name="f"
      arguments: MemberExpression[339,370] computed
        object: ArrayExpression[339,362]
          elements[0]: CallExpression[340,343]
            callee: Identifier[340,341] name="x"
          elements[1]: Literal[345,346] value=2 raw="2"
          elements[2]: Literal[348,351] value="a" raw="'a'"
          elements[3]: BinaryExpression[353,356] operator="+"
            left: Literal[353,354] value=1 raw="1"
            right: Literal[355,356] value=1 raw="1"
          elements[4]: CallExpression[358,361]
            callee: Identifier[358,359] name="y"
        property: Literal[363,369] value="push" raw="\"push\""
```

## prints {"mode":"beautify"}: code

```
f([][-1]);
f([][1]);
f([][[]]);
f([][0 + []]);

f([x(), 2, "a", 1 + 1, y()][-1]);
f([x(), 2, "a", 1 + 1, y()][10]);
f([].invalid);
f([]["invalid"]);

f([x(), 2, "a", 1 + 1, y()].invalid);
f([x(), 2, "a", 1 + 1, y()]["invalid"]);
f([].push);
f([]["push"]);

f([x(), 2, "a", 1 + 1, y()].push);
f([x(), 2, "a", 1 + 1, y()]["push"]);
```

## prints {"mode":"minify"}: code

```
f([][-1]);f([][1]);f([][[]]);f([][0+[]]);f([x(),2,"a",1+1,y()][-1]);f([x(),2,"a",1+1,y()][10]);f([].invalid);f([]["invalid"]);f([x(),2,"a",1+1,y()].invalid);f([x(),2,"a",1+1,y()]["invalid"]);f([].push);f([]["push"]);f([x(),2,"a",1+1,y()].push);f([x(),2,"a",1+1,y()]["push"]);
```

## prints {"mode":"minify","compress":{"defaults":true,"toplevel":true,"unused":false,"dead_code":false,"passes":10},"mangle":false}: code

```
f(void 0),f(void 0),f(void 0),f(void 0),f((x(),void y())),f((x(),void y())),f(void 0),f(void 0),f((x(),void y())),f((x(),void y())),f([].push),f([].push),f([x(),y()].push),f([x(),y()].push);
```

## prints {"mode":"copy"}: code

```
// Out of bounds
f([][-1]);
f([][1]);
f([][[]]);
f([][0+[]]);

f([x(), 2, 'a', 1+1, y()][-1]);
f([x(), 2, 'a', 1+1, y()][10]);

// Invalid property
f([].invalid);
f([]["invalid"]);

f([x(), 2, 'a', 1+1, y()].invalid);
f([x(), 2, 'a', 1+1, y()]["invalid"]);

// Valid property
f([].push);
f([]["push"]);

f([x(), 2, 'a', 1+1, y()].push);
f([x(), 2, 'a', 1+1, y()]["push"]);

```
