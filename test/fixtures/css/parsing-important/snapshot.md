## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,6] ident[6,10] colon[10,11] whitespace[11,12] ident[12,21] semicolon[21,22] whitespace[22,24] ident[24,29] colon[29,30] whitespace[30,31] ident[31,34] whitespace[34,35] ident[35,44] semicolon[44,45] whitespace[45,47] ident[47,52] colon[52,53] whitespace[53,54] dimension[54,57|54,55|55,57]integer delim[57,58] ident[58,67] semicolon[67,68] whitespace[68,70] ident[70,75] colon[75,76] whitespace[76,77] ident[77,80] delim[80,81] ident[81,90] semicolon[90,91] whitespace[91,93] ident[93,98] colon[98,99] whitespace[99,100] ident[100,103] whitespace[103,104] delim[104,105] ident[105,114] semicolon[114,115] whitespace[115,117] ident[117,122] colon[122,123] whitespace[123,124] ident[124,127] whitespace[127,129] delim[129,130] ident[130,139] semicolon[139,140] whitespace[140,142] ident[142,147] colon[147,148] whitespace[148,149] ident[149,152] whitespace[152,153] delim[153,154] whitespace[154,157] ident[157,166] whitespace[166,169] semicolon[169,170] whitespace[170,172] ident[172,177] colon[177,178] whitespace[178,179] ident[179,183] whitespace[183,184] delim[184,185] ident[185,194] semicolon[194,195] whitespace[195,197] ident[197,202] colon[202,203] whitespace[203,204] ident[204,209] whitespace[209,210] delim[210,211] whitespace[211,214] ident[214,223] whitespace[223,226] semicolon[226,227] whitespace[227,229] ident[229,235] colon[235,236] whitespace[236,237] dimension[237,241|237,239|239,241]integer whitespace[241,247] delim[247,248] whitespace[248,254] ident[254,263] semicolon[263,264] whitespace[264,266] ident[266,273] colon[273,274] whitespace[274,275] dimension[275,279|275,277|277,279]integer whitespace[279,284] delim[284,285] whitespace[285,287] comment[287,297|289,295|287,289]/* whitespace[297,300] ident[300,309] semicolon[309,310] whitespace[310,312] ident[312,317] colon[317,318] whitespace[318,319] dimension[319,324|319,322|322,324]integer whitespace[324,325] delim[325,326] whitespace[326,327] comment[327,338|329,336|327,329]/* whitespace[338,339] ident[339,348] semicolon[348,349] whitespace[349,351] ident[351,357] colon[357,358] whitespace[358,359] dimension[359,364|359,362|362,364]integer whitespace[364,365] comment[365,376|367,374|365,367]/* whitespace[376,377] ident[377,386] semicolon[386,387] whitespace[387,389] ident[389,396] colon[396,397] whitespace[397,398] number[398,399]integer whitespace[399,400] string[400,402|401,401] delim[402,403] whitespace[403,404] ident[404,413] semicolon[413,414] whitespace[414,416] ident[416,423] colon[423,424] whitespace[424,425] dimension[425,428|425,426|426,428]integer comment[428,437|430,435|428,430]/* delim[437,438] ident[438,447] semicolon[447,448] whitespace[448,450] ident[450,454] colon[454,455] whitespace[455,456] ident[456,459] whitespace[459,460] delim[460,461] ident[461,470] semicolon[470,471] whitespace[471,473] ident[473,478] colon[478,479] whitespace[479,480] ident[480,483] whitespace[483,484] delim[484,485] ident[485,495] semicolon[495,496] whitespace[496,497] right-curly-bracket[497,498] whitespace[498,499] end=499
```

## parses: tree

```
Stylesheet[0,499]
  rules: QualifiedRule[0,498] block[3,498]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    declarations[0]: Declaration[6,21] name="prop" name[6,10] value[12,21]
      value: Ident[12,21] value="important"
    declarations[1]: Declaration[24,44] name="color" name[24,29] value[31,44]
      value[0]: Ident[31,34] value="red"
      value[1]: Whitespace[34,35] value=" "
      value[2]: Ident[35,44] value="important"
    declarations[2]: Declaration[47,67] name="width" important name[47,52] value[54,57]
      value: Dimension[54,57] name="px" value=1 integer name[55,57] value[54,55]
    declarations[3]: Declaration[70,90] name="color" important name[70,75] value[77,80]
      value: Ident[77,80] value="red"
    declarations[4]: Declaration[93,114] name="color" important name[93,98] value[100,103]
      value: Ident[100,103] value="red"
    declarations[5]: Declaration[117,139] name="color" important name[117,122] value[124,127]
      value: Ident[124,127] value="red"
    declarations[6]: Declaration[142,169] name="color" important name[142,147] value[149,152]
      value: Ident[149,152] value="red"
    declarations[7]: Declaration[172,194] name="color" important name[172,177] value[179,183]
      value: Ident[179,183] value="blue"
    declarations[8]: Declaration[197,226] name="color" important name[197,202] value[204,209]
      value: Ident[204,209] value="white"
    declarations[9]: Declaration[229,263] name="margin" important name[229,235] value[237,241]
      value: Dimension[237,241] name="px" value=10 integer name[239,241] value[237,239]
    declarations[10]: Declaration[266,309] name="padding" important name[266,273] value[275,279]
      value: Dimension[275,279] name="px" value=20 integer name[277,279] value[275,277]
    declarations[11]: Declaration[312,348] name="width" important name[312,317] value[319,324]
      value: Dimension[319,324] name="px" value=100 integer name[322,324] value[319,322]
    declarations[12]: Declaration[351,386] name="height" name[351,357] value[359,386]
      value[0]: Dimension[359,364] name="px" value=100 integer name[362,364] value[359,362]
      value[1]: Whitespace[364,365] value=" "
      value[2]: Whitespace[376,377] value=" "
      value[3]: Ident[377,386] value="important"
    declarations[13]: Declaration[389,413] name="z-index" important name[389,396] value[398,402]
      value[0]: Number[398,399] value=1 integer value[398,399]
      value[1]: Whitespace[399,400] value=" "
      value[2]: String[400,402] value[401,401]
    declarations[14]: Declaration[416,447] name="padding" important name[416,423] value[425,428]
      value: Dimension[425,428] name="px" value=1 integer name[426,428] value[425,426]
    declarations[15]: Declaration[450,470] name="prop" important name[450,454] value[456,459]
      value: Ident[456,459] value="red"
    declarations[16]: Declaration[473,495] name="color" important name[473,478] value[480,483]
      value: Ident[480,483] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  prop: important;
  color: red important;
  width: 1px !important;
  color: red !important;
  color: red !important;
  color: red !important;
  color: red !important;
  color: blue !important;
  color: white !important;
  margin: 10px !important;
  padding: 20px !  /* test */   important;
  width: 100px ! /*! test */ important;
  height: 100px /*! test */ important;
  z-index: 1 "" !important;
  padding: 1px /* sep */ !important;
  prop: red !important;
  color: red !important;
}

```

## prints {"mode":"minify"}: code

```
.a{prop:important;color:red important;margin:10px!important;width:100px!important;height:100px important;z-index:1""!important;padding:1px!important;prop:red!important;color:red!important}/*! test *//*! test */
```

## prints {"mode":"copy"}: code

```
.a {
	prop: important;
	color: red important;
	width: 1px!important;
	color: red!important;
	color: red !important;
	color: red  !important;
	color: red !   important   ;
	color: blue !IMPORTANT;
	color: white !   IMPORTANT   ;
	margin: 10px      !      important;
	padding: 20px     !  /* test */   important;
	width: 100px ! /*! test */ important;
	height: 100px /*! test */ important;
	z-index: 1 ""! important;
	padding: 1px/* sep */!important;
	prop: red !iMpOrTaNt;
	color: red !imp\ortant;
}

```
