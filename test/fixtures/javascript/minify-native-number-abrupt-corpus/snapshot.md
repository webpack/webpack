## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] ([12,13] num[13,17] )[17,18] .[18,19] name[19,26] ([26,27] +/-[27,28] num[28,29] )[29,30] )[30,31] ;[31,32] name[33,40] .[40,41] name[41,44] ([44,45] ([45,46] num[46,50] )[50,51] .[51,52] name[52,59] ([59,60] +/-[60,61] name[61,69] )[69,70] )[70,71] ;[71,72] name[73,80] .[80,81] name[81,84] ([84,85] name[85,93] .[93,94] name[94,101] ([101,102] +/-[102,103] num[103,104] )[104,105] )[105,106] ;[106,107] name[108,115] .[115,116] name[116,119] ([119,120] name[120,123] .[123,124] name[124,131] ([131,132] +/-[132,133] num[133,134] )[134,135] )[135,136] ;[136,137] name[138,145] .[145,146] name[146,149] ([149,150] ([150,151] num[151,155] )[155,156] .[156,157] name[157,164] ([164,165] +/-[165,166] num[166,169] )[169,170] )[170,171] ;[171,172] name[173,180] .[180,181] name[181,184] ([184,185] ([185,186] num[186,190] )[190,191] .[191,192] name[192,199] ([199,200] name[200,203] )[203,204] )[204,205] ;[205,206] name[207,214] .[214,215] name[215,218] ([218,219] ([219,220] num[220,224] )[224,225] .[225,226] name[226,239] ([239,240] +/-[240,241] num[241,242] )[242,243] )[243,244] ;[244,245] name[246,253] .[253,254] name[254,257] ([257,258] name[258,266] .[266,267] name[267,280] ([280,281] +/-[281,282] num[282,283] )[283,284] )[284,285] ;[285,286] name[287,294] .[294,295] name[295,298] ([298,299] name[299,302] .[302,303] name[303,316] ([316,317] +/-[317,318] num[318,319] )[319,320] )[320,321] ;[321,322] name[323,330] .[330,331] name[331,334] ([334,335] ([335,336] num[336,340] )[340,341] .[341,342] name[342,355] ([355,356] +/-[356,357] num[357,360] )[360,361] )[361,362] ;[362,363] name[364,371] .[371,372] name[372,375] ([375,376] ([376,377] num[377,381] )[381,382] .[382,383] name[383,396] ([396,397] name[397,400] )[400,401] )[401,402] ;[402,403] name[404,411] .[411,412] name[412,415] ([415,416] ([416,417] num[417,421] )[421,422] .[422,423] name[423,434] ([434,435] +/-[435,436] num[436,437] )[437,438] )[438,439] ;[439,440] name[441,448] .[448,449] name[449,452] ([452,453] name[453,461] .[461,462] name[462,473] ([473,474] +/-[474,475] num[475,476] )[476,477] )[477,478] ;[478,479] name[480,487] .[487,488] name[488,491] ([491,492] name[492,495] .[495,496] name[496,507] ([507,508] +/-[508,509] num[509,510] )[510,511] )[511,512] ;[512,513] end=514
```

## parses: tree

```
Program[0,514] sourceType="module"
  body[0]: ExpressionStatement[0,32]
    expression: CallExpression[0,31]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[12,30]
        callee: MemberExpression[12,26]
          object: Literal[13,17] value=1.23 raw="1.23"
          property: Identifier[19,26] name="toFixed"
        arguments: UnaryExpression[27,29] prefix operator="-"
          argument: Literal[28,29] value=1 raw="1"
  body[1]: ExpressionStatement[33,72]
    expression: CallExpression[33,71]
      callee: MemberExpression[33,44]
        object: Identifier[33,40] name="console"
        property: Identifier[41,44] name="log"
      arguments: CallExpression[45,70]
        callee: MemberExpression[45,59]
          object: Literal[46,50] value=1.23 raw="1.23"
          property: Identifier[52,59] name="toFixed"
        arguments: UnaryExpression[60,69] prefix operator="-"
          argument: Identifier[61,69] name="Infinity"
  body[2]: ExpressionStatement[73,107]
    expression: CallExpression[73,106]
      callee: MemberExpression[73,84]
        object: Identifier[73,80] name="console"
        property: Identifier[81,84] name="log"
      arguments: CallExpression[85,105]
        callee: MemberExpression[85,101]
          object: Identifier[85,93] name="Infinity"
          property: Identifier[94,101] name="toFixed"
        arguments: UnaryExpression[102,104] prefix operator="-"
          argument: Literal[103,104] value=1 raw="1"
  body[3]: ExpressionStatement[108,137]
    expression: CallExpression[108,136]
      callee: MemberExpression[108,119]
        object: Identifier[108,115] name="console"
        property: Identifier[116,119] name="log"
      arguments: CallExpression[120,135]
        callee: MemberExpression[120,131]
          object: Identifier[120,123] name="NaN"
          property: Identifier[124,131] name="toFixed"
        arguments: UnaryExpression[132,134] prefix operator="-"
          argument: Literal[133,134] value=1 raw="1"
  body[4]: ExpressionStatement[138,172]
    expression: CallExpression[138,171]
      callee: MemberExpression[138,149]
        object: Identifier[138,145] name="console"
        property: Identifier[146,149] name="log"
      arguments: CallExpression[150,170]
        callee: MemberExpression[150,164]
          object: Literal[151,155] value=1.23 raw="1.23"
          property: Identifier[157,164] name="toFixed"
        arguments: UnaryExpression[165,169] prefix operator="-"
          argument: Literal[166,169] value=0.9 raw="0.9"
  body[5]: ExpressionStatement[173,206]
    expression: CallExpression[173,205]
      callee: MemberExpression[173,184]
        object: Identifier[173,180] name="console"
        property: Identifier[181,184] name="log"
      arguments: CallExpression[185,204]
        callee: MemberExpression[185,199]
          object: Literal[186,190] value=1.23 raw="1.23"
          property: Identifier[192,199] name="toFixed"
        arguments: Identifier[200,203] name="NaN"
  body[6]: ExpressionStatement[207,245]
    expression: CallExpression[207,244]
      callee: MemberExpression[207,218]
        object: Identifier[207,214] name="console"
        property: Identifier[215,218] name="log"
      arguments: CallExpression[219,243]
        callee: MemberExpression[219,239]
          object: Literal[220,224] value=1.23 raw="1.23"
          property: Identifier[226,239] name="toExponential"
        arguments: UnaryExpression[240,242] prefix operator="-"
          argument: Literal[241,242] value=1 raw="1"
  body[7]: ExpressionStatement[246,286]
    expression: CallExpression[246,285]
      callee: MemberExpression[246,257]
        object: Identifier[246,253] name="console"
        property: Identifier[254,257] name="log"
      arguments: CallExpression[258,284]
        callee: MemberExpression[258,280]
          object: Identifier[258,266] name="Infinity"
          property: Identifier[267,280] name="toExponential"
        arguments: UnaryExpression[281,283] prefix operator="-"
          argument: Literal[282,283] value=1 raw="1"
  body[8]: ExpressionStatement[287,322]
    expression: CallExpression[287,321]
      callee: MemberExpression[287,298]
        object: Identifier[287,294] name="console"
        property: Identifier[295,298] name="log"
      arguments: CallExpression[299,320]
        callee: MemberExpression[299,316]
          object: Identifier[299,302] name="NaN"
          property: Identifier[303,316] name="toExponential"
        arguments: UnaryExpression[317,319] prefix operator="-"
          argument: Literal[318,319] value=1 raw="1"
  body[9]: ExpressionStatement[323,363]
    expression: CallExpression[323,362]
      callee: MemberExpression[323,334]
        object: Identifier[323,330] name="console"
        property: Identifier[331,334] name="log"
      arguments: CallExpression[335,361]
        callee: MemberExpression[335,355]
          object: Literal[336,340] value=1.23 raw="1.23"
          property: Identifier[342,355] name="toExponential"
        arguments: UnaryExpression[356,360] prefix operator="-"
          argument: Literal[357,360] value=0.9 raw="0.9"
  body[10]: ExpressionStatement[364,403]
    expression: CallExpression[364,402]
      callee: MemberExpression[364,375]
        object: Identifier[364,371] name="console"
        property: Identifier[372,375] name="log"
      arguments: CallExpression[376,401]
        callee: MemberExpression[376,396]
          object: Literal[377,381] value=1.23 raw="1.23"
          property: Identifier[383,396] name="toExponential"
        arguments: Identifier[397,400] name="NaN"
  body[11]: ExpressionStatement[404,440]
    expression: CallExpression[404,439]
      callee: MemberExpression[404,415]
        object: Identifier[404,411] name="console"
        property: Identifier[412,415] name="log"
      arguments: CallExpression[416,438]
        callee: MemberExpression[416,434]
          object: Literal[417,421] value=1.23 raw="1.23"
          property: Identifier[423,434] name="toPrecision"
        arguments: UnaryExpression[435,437] prefix operator="-"
          argument: Literal[436,437] value=1 raw="1"
  body[12]: ExpressionStatement[441,479]
    expression: CallExpression[441,478]
      callee: MemberExpression[441,452]
        object: Identifier[441,448] name="console"
        property: Identifier[449,452] name="log"
      arguments: CallExpression[453,477]
        callee: MemberExpression[453,473]
          object: Identifier[453,461] name="Infinity"
          property: Identifier[462,473] name="toPrecision"
        arguments: UnaryExpression[474,476] prefix operator="-"
          argument: Literal[475,476] value=1 raw="1"
  body[13]: ExpressionStatement[480,513]
    expression: CallExpression[480,512]
      callee: MemberExpression[480,491]
        object: Identifier[480,487] name="console"
        property: Identifier[488,491] name="log"
      arguments: CallExpression[492,511]
        callee: MemberExpression[492,507]
          object: Identifier[492,495] name="NaN"
          property: Identifier[496,507] name="toPrecision"
        arguments: UnaryExpression[508,510] prefix operator="-"
          argument: Literal[509,510] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
console.log(1.23.toFixed(-1));
console.log(1.23.toFixed(-Infinity));
console.log(Infinity.toFixed(-1));
console.log(NaN.toFixed(-1));
console.log(1.23.toFixed(-.9));
console.log(1.23.toFixed(NaN));
console.log(1.23.toExponential(-1));
console.log(Infinity.toExponential(-1));
console.log(NaN.toExponential(-1));
console.log(1.23.toExponential(-.9));
console.log(1.23.toExponential(NaN));
console.log(1.23.toPrecision(-1));
console.log(Infinity.toPrecision(-1));
console.log(NaN.toPrecision(-1));
```

## prints {"mode":"minify"}: code

```
console.log(1.23.toFixed(-1));console.log(1.23.toFixed(-Infinity));console.log(Infinity.toFixed(-1));console.log(NaN.toFixed(-1));console.log(1.23.toFixed(-.9));console.log(1.23.toFixed(NaN));console.log(1.23.toExponential(-1));console.log(Infinity.toExponential(-1));console.log(NaN.toExponential(-1));console.log(1.23.toExponential(-.9));console.log(1.23.toExponential(NaN));console.log(1.23.toPrecision(-1));console.log(Infinity.toPrecision(-1));console.log(NaN.toPrecision(-1));
```

## prints {"mode":"minify","compress":{"defaults":true,"evaluate":true,"passes":10},"mangle":false}: code

```
console.log(1.23.toFixed(-1));
```

## prints {"mode":"copy"}: code

```
console.log((1.23).toFixed(-1));
console.log((1.23).toFixed(-Infinity));
console.log(Infinity.toFixed(-1));
console.log(NaN.toFixed(-1));
console.log((1.23).toFixed(-0.9));
console.log((1.23).toFixed(NaN));
console.log((1.23).toExponential(-1));
console.log(Infinity.toExponential(-1));
console.log(NaN.toExponential(-1));
console.log((1.23).toExponential(-0.9));
console.log((1.23).toExponential(NaN));
console.log((1.23).toPrecision(-1));
console.log(Infinity.toPrecision(-1));
console.log(NaN.toPrecision(-1));

```
