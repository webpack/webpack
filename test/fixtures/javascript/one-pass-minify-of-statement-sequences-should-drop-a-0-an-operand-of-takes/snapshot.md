## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] [[24,25] ([25,26] num[26,27] |[27,28] num[28,29] )[29,30] <</>>/>>>[30,33] name[33,34] ,[34,35] ([35,36] name[36,37] +/-[37,38] num[38,39] |[39,40] num[40,41] )[41,42] <</>>/>>>[42,45] name[45,46] ,[46,47] ([47,48] name[48,49] ++/--[49,51] |[51,52] num[52,53] )[53,54] <</>>/>>>[54,57] name[57,58] ,[58,59] ([59,60] !/~[60,61] name[61,62] |[62,63] num[63,64] )[64,65] <</>>/>>>[65,68] name[68,69] ,[69,70] name[70,71] <</>>/>>>[71,74] ([74,75] num[75,76] |[76,77] num[77,78] )[78,79] ,[79,80] ([80,81] name[81,82] |[82,83] num[83,84] )[84,85] <</>>/>>>[85,88] name[88,89] ,[89,90] ([90,91] +/-[91,92] name[92,93] |[93,94] num[94,95] )[95,96] <</>>/>>>[96,99] name[99,100] ,[100,101] ([101,102] name[102,103] .[103,104] name[104,105] |[105,106] num[106,107] )[107,108] <</>>/>>>[108,111] name[111,112] ,[112,113] name[113,114] <</>>/>>>[114,117] ([117,118] name[118,119] |[119,120] num[120,121] )[121,122] ,[122,123] ([123,124] name[124,125] |[125,126] num[126,127] )[127,128] <</>>/>>>[128,130] name[130,131] ][131,132] }[132,133] name[133,140] .[140,141] name[141,144] ([144,145] name[145,146] ([146,147] +/-[147,148] num[148,149] ,[149,150] num[150,151] )[151,152] .[152,153] name[153,157] ([157,158] )[158,159] ,[159,160] name[160,161] ([161,162] num[162,165] ,[165,166] num[166,168] )[168,169] .[169,170] name[170,174] ([174,175] )[175,176] ,[176,177] name[177,178] ([178,179] string[179,182|180,181]="8" ,[182,183] num[183,184] ,[184,185] {[185,186] name[186,187] :[187,188] num[188,189] }[189,190] )[190,191] .[191,192] name[192,196] ([196,197] )[197,198] )[198,199] end=199
```

## parses: tree

```
Program[0,199] sourceType="module"
  body[0]: FunctionDeclaration[0,133]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="v"
    params[1]: Identifier[13,14] name="s"
    params[2]: Identifier[15,16] name="o"
    body: BlockStatement[17,133]
      body: ReturnStatement[18,132]
        argument: ArrayExpression[24,132]
          elements[0]: BinaryExpression[25,34] operator=">>>"
            left: BinaryExpression[26,29] operator="|"
              left: Literal[26,27] value=1 raw="1"
              right: Literal[28,29] value=0 raw="0"
            right: Identifier[33,34] name="s"
          elements[1]: BinaryExpression[35,46] operator=">>>"
            left: BinaryExpression[36,41] operator="|"
              left: BinaryExpression[36,39] operator="-"
                left: Identifier[36,37] name="v"
                right: Literal[38,39] value=0 raw="0"
              right: Literal[40,41] value=0 raw="0"
            right: Identifier[45,46] name="s"
          elements[2]: BinaryExpression[47,58] operator=">>>"
            left: BinaryExpression[48,53] operator="|"
              left: UpdateExpression[48,51] operator="++"
                argument: Identifier[48,49] name="v"
              right: Literal[52,53] value=0 raw="0"
            right: Identifier[57,58] name="s"
          elements[3]: BinaryExpression[59,69] operator=">>>"
            left: BinaryExpression[60,64] operator="|"
              left: UnaryExpression[60,62] prefix operator="~"
                argument: Identifier[61,62] name="v"
              right: Literal[63,64] value=0 raw="0"
            right: Identifier[68,69] name="s"
          elements[4]: BinaryExpression[70,79] operator=">>>"
            left: Identifier[70,71] name="v"
            right: BinaryExpression[75,78] operator="|"
              left: Literal[75,76] value=1 raw="1"
              right: Literal[77,78] value=0 raw="0"
          elements[5]: BinaryExpression[80,89] operator=">>>"
            left: BinaryExpression[81,84] operator="|"
              left: Identifier[81,82] name="v"
              right: Literal[83,84] value=0 raw="0"
            right: Identifier[88,89] name="s"
          elements[6]: BinaryExpression[90,100] operator=">>>"
            left: BinaryExpression[91,95] operator="|"
              left: UnaryExpression[91,93] prefix operator="+"
                argument: Identifier[92,93] name="v"
              right: Literal[94,95] value=0 raw="0"
            right: Identifier[99,100] name="s"
          elements[7]: BinaryExpression[101,112] operator=">>>"
            left: BinaryExpression[102,107] operator="|"
              left: MemberExpression[102,105]
                object: Identifier[102,103] name="o"
                property: Identifier[104,105] name="x"
              right: Literal[106,107] value=0 raw="0"
            right: Identifier[111,112] name="s"
          elements[8]: BinaryExpression[113,122] operator=">>>"
            left: Identifier[113,114] name="v"
            right: BinaryExpression[118,121] operator="|"
              left: Identifier[118,119] name="s"
              right: Literal[120,121] value=0 raw="0"
          elements[9]: BinaryExpression[123,131] operator=">>"
            left: BinaryExpression[124,127] operator="|"
              left: Identifier[124,125] name="v"
              right: Literal[126,127] value=0 raw="0"
            right: Identifier[130,131] name="s"
  body[1]: ExpressionStatement[133,199]
    expression: CallExpression[133,199]
      callee: MemberExpression[133,144]
        object: Identifier[133,140] name="console"
        property: Identifier[141,144] name="log"
      arguments[0]: CallExpression[145,159]
        callee: MemberExpression[145,157]
          object: CallExpression[145,152]
            callee: Identifier[145,146] name="f"
            arguments[0]: UnaryExpression[147,149] prefix operator="-"
              argument: Literal[148,149] value=1 raw="1"
            arguments[1]: Literal[150,151] value=0 raw="0"
          property: Identifier[153,157] name="join"
      arguments[1]: CallExpression[160,176]
        callee: MemberExpression[160,174]
          object: CallExpression[160,169]
            callee: Identifier[160,161] name="f"
            arguments[0]: Literal[162,165] value=4.7 raw="4.7"
            arguments[1]: Literal[166,168] value=33 raw="33"
          property: Identifier[170,174] name="join"
      arguments[2]: CallExpression[177,198]
        callee: MemberExpression[177,196]
          object: CallExpression[177,191]
            callee: Identifier[177,178] name="f"
            arguments[0]: Literal[179,182] value="8" raw="\"8\""
            arguments[1]: Literal[183,184] value=1 raw="1"
            arguments[2]: ObjectExpression[185,190]
              properties: Property[186,189] kind="init"
                key: Identifier[186,187] name="x"
                value: Literal[188,189] value=2 raw="2"
          property: Identifier[192,196] name="join"
```

## prints {"mode":"beautify"}: code

```
function f(v, s, o) {
  return [
    (1 | 0) >>> s,
    (v - 0 | 0) >>> s,
    (v++ | 0) >>> s,
    (~v | 0) >>> s,
    v >>> (1 | 0),
    (v | 0) >>> s,
    (+v | 0) >>> s,
    (o.x | 0) >>> s,
    v >>> (s | 0),
    (v | 0) >> s
  ];
}
console.log(f(-1, 0).join(), f(4.7, 33).join(), f("8", 1, { x: 2 }).join());
```

## prints {"mode":"minify"}: code

```
function f(v,s,o){return[(1|0)>>>s,(v-0|0)>>>s,(v++|0)>>>s,(~v|0)>>>s,v>>>(1|0),(v|0)>>>s,(+v|0)>>>s,(o.x|0)>>>s,v>>>(s|0),(v|0)>>s]}console.log(f(-1,0).join(),f(4.7,33).join(),f("8",1,{x:2}).join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(v,s,o){return[1>>>s,v-0>>>s,(v++|0)>>>s,(~v|0)>>>s,v>>>1,(v|0)>>>s,(v|0)>>>s,(o.x|0)>>>s,v>>>(s|0),(v|0)>>s]}console.log(f(-1,0).join(),f(4.7,33).join(),f("8",1,{x:2}).join());
```

## prints {"mode":"copy"}: code

```
function f(v,s,o){return[(1|0)>>>s,(v-0|0)>>>s,(v++|0)>>>s,(~v|0)>>>s,v>>>(1|0),(v|0)>>>s,(+v|0)>>>s,(o.x|0)>>>s,v>>>(s|0),(v|0)>>s]}console.log(f(-1,0).join(),f(4.7,33).join(),f("8",1,{x:2}).join())
```
