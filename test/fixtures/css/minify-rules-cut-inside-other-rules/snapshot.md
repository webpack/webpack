## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,6] ident[6,7] whitespace[7,8] left-curly-bracket[8,9] whitespace[9,10] ident[10,13] colon[13,14] whitespace[14,15] number[15,16]integer whitespace[16,17] delim[17,18] ident[18,27] semicolon[27,28] whitespace[28,29] ident[29,32] colon[32,33] whitespace[33,34] dimension[34,37|34,35|35,37]integer whitespace[37,38] right-curly-bracket[38,39] whitespace[39,41] ident[41,42] whitespace[42,43] left-curly-bracket[43,44] whitespace[44,45] ident[45,50] colon[50,51] whitespace[51,52] ident[52,55] semicolon[55,56] whitespace[56,57] ident[57,60] colon[60,61] whitespace[61,62] number[62,63]integer whitespace[63,64] delim[64,65] ident[65,74] whitespace[74,75] right-curly-bracket[75,76] whitespace[76,78] ident[78,79] whitespace[79,80] left-curly-bracket[80,81] whitespace[81,82] ident[82,87] colon[87,88] whitespace[88,89] ident[89,92] semicolon[92,93] whitespace[93,94] ident[94,97] colon[97,98] whitespace[98,99] dimension[99,102|99,100|100,102]integer whitespace[102,103] right-curly-bracket[103,104] whitespace[104,105] right-curly-bracket[105,106] whitespace[106,107] delim[107,108] ident[108,109] whitespace[109,110] left-curly-bracket[110,111] whitespace[111,113] ident[113,114] whitespace[114,115] left-curly-bracket[115,116] whitespace[116,117] ident[117,121] colon[121,122] whitespace[122,123] number[123,124]integer semicolon[124,125] whitespace[125,126] ident[126,129] colon[129,130] whitespace[130,131] number[131,132]integer whitespace[132,133] delim[133,134] ident[134,143] whitespace[143,144] right-curly-bracket[144,145] whitespace[145,147] ident[147,148] whitespace[148,149] left-curly-bracket[149,150] whitespace[150,151] ident[151,154] colon[154,155] whitespace[155,156] number[156,157]integer whitespace[157,158] delim[158,159] ident[159,168] whitespace[168,169] right-curly-bracket[169,170] whitespace[170,172] ident[172,173] whitespace[173,174] left-curly-bracket[174,175] whitespace[175,176] ident[176,180] colon[180,181] whitespace[181,182] number[182,183]integer semicolon[183,184] whitespace[184,185] ident[185,188] colon[188,189] whitespace[189,190] number[190,191]integer whitespace[191,192] right-curly-bracket[192,193] whitespace[193,194] right-curly-bracket[194,195] whitespace[195,196] at-keyword[196,202|197,202] whitespace[202,203] ident[203,208] whitespace[208,209] left-curly-bracket[209,210] whitespace[210,211] delim[211,212] ident[212,213] whitespace[213,214] left-curly-bracket[214,215] whitespace[215,216] ident[216,219] colon[219,220] whitespace[220,221] number[221,222]integer whitespace[222,223] right-curly-bracket[223,224] whitespace[224,225] right-curly-bracket[225,226] whitespace[226,227] at-keyword[227,233|228,233] whitespace[233,234] ident[234,239] whitespace[239,240] left-curly-bracket[240,241] whitespace[241,242] delim[242,243] ident[243,244] whitespace[244,245] left-curly-bracket[245,246] whitespace[246,247] ident[247,250] colon[250,251] whitespace[251,252] number[252,253]integer whitespace[253,254] delim[254,255] ident[255,264] whitespace[264,265] right-curly-bracket[265,266] whitespace[266,267] right-curly-bracket[267,268] whitespace[268,269] delim[269,270] ident[270,271] whitespace[271,272] left-curly-bracket[272,273] whitespace[273,275] ident[275,276] whitespace[276,277] left-curly-bracket[277,278] whitespace[278,279] ident[279,283] colon[283,284] whitespace[284,285] number[285,286]integer whitespace[286,287] right-curly-bracket[287,288] whitespace[288,290] delim[290,291] ident[291,292] whitespace[292,293] left-curly-bracket[293,294] whitespace[294,295] ident[295,300] colon[300,301] whitespace[301,302] ident[302,305] whitespace[305,306] right-curly-bracket[306,307] whitespace[307,309] ident[309,310] whitespace[310,311] left-curly-bracket[311,312] whitespace[312,313] ident[313,317] colon[317,318] whitespace[318,319] number[319,320]integer semicolon[320,321] whitespace[321,322] ident[322,325] colon[325,326] whitespace[326,327] number[327,328]integer whitespace[328,329] right-curly-bracket[329,330] whitespace[330,331] right-curly-bracket[331,332] whitespace[332,333] delim[333,334] ident[334,335] whitespace[335,336] left-curly-bracket[336,337] whitespace[337,339] ident[339,340] whitespace[340,341] left-curly-bracket[341,342] whitespace[342,343] ident[343,346] colon[346,347] whitespace[347,348] number[348,349]integer whitespace[349,350] right-curly-bracket[350,351] whitespace[351,353] delim[353,354] ident[354,355] whitespace[355,356] left-curly-bracket[356,357] whitespace[357,358] ident[358,363] colon[363,364] whitespace[364,365] ident[365,368] whitespace[368,369] right-curly-bracket[369,370] whitespace[370,371] right-curly-bracket[371,372] whitespace[372,373] end=373
```

## parses: tree

```
Stylesheet[0,373]
  rules[0]: QualifiedRule[0,106] block[3,106]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="r"
    prelude[2]: Whitespace[2,3] value=" "
    rules[0]: QualifiedRule[6,39] block[8,39]
      prelude[0]: Ident[6,7] value="a"
      prelude[1]: Whitespace[7,8] value=" "
      declarations[0]: Declaration[10,27] name="top" important name[10,13] value[15,16]
        value: Number[15,16] value=0 integer value[15,16]
      declarations[1]: Declaration[29,38] name="top" name[29,32] value[34,37]
        value: Dimension[34,37] name="px" value=1 integer name[35,37] value[34,35]
    rules[1]: QualifiedRule[41,76] block[43,76]
      prelude[0]: Ident[41,42] value="a"
      prelude[1]: Whitespace[42,43] value=" "
      declarations[0]: Declaration[45,55] name="color" name[45,50] value[52,55]
        value: Ident[52,55] value="red"
      declarations[1]: Declaration[57,75] name="top" important name[57,60] value[62,63]
        value: Number[62,63] value=0 integer value[62,63]
    rules[2]: QualifiedRule[78,104] block[80,104]
      prelude[0]: Ident[78,79] value="a"
      prelude[1]: Whitespace[79,80] value=" "
      declarations[0]: Declaration[82,92] name="color" name[82,87] value[89,92]
        value: Ident[89,92] value="red"
      declarations[1]: Declaration[94,103] name="top" name[94,97] value[99,102]
        value: Dimension[99,102] name="px" value=1 integer name[100,102] value[99,100]
  rules[1]: QualifiedRule[107,195] block[110,195]
    prelude[0]: Delim[107,108] value="."
    prelude[1]: Ident[108,109] value="s"
    prelude[2]: Whitespace[109,110] value=" "
    rules[0]: QualifiedRule[113,145] block[115,145]
      prelude[0]: Ident[113,114] value="a"
      prelude[1]: Whitespace[114,115] value=" "
      declarations[0]: Declaration[117,124] name="left" name[117,121] value[123,124]
        value: Number[123,124] value=0 integer value[123,124]
      declarations[1]: Declaration[126,144] name="top" important name[126,129] value[131,132]
        value: Number[131,132] value=0 integer value[131,132]
    rules[1]: QualifiedRule[147,170] block[149,170]
      prelude[0]: Ident[147,148] value="a"
      prelude[1]: Whitespace[148,149] value=" "
      declarations: Declaration[151,169] name="top" important name[151,154] value[156,157]
        value: Number[156,157] value=0 integer value[156,157]
    rules[2]: QualifiedRule[172,193] block[174,193]
      prelude[0]: Ident[172,173] value="a"
      prelude[1]: Whitespace[173,174] value=" "
      declarations[0]: Declaration[176,183] name="left" name[176,180] value[182,183]
        value: Number[182,183] value=0 integer value[182,183]
      declarations[1]: Declaration[185,192] name="top" name[185,188] value[190,191]
        value: Number[190,191] value=0 integer value[190,191]
  rules[2]: AtRule[196,226] name="media" name[197,202] block[209,226]
    prelude[0]: Whitespace[202,203] value=" "
    prelude[1]: Ident[203,208] value="print"
    prelude[2]: Whitespace[208,209] value=" "
    rules: QualifiedRule[211,224] block[214,224]
      prelude[0]: Delim[211,212] value="."
      prelude[1]: Ident[212,213] value="t"
      prelude[2]: Whitespace[213,214] value=" "
      declarations: Declaration[216,223] name="top" name[216,219] value[221,222]
        value: Number[221,222] value=0 integer value[221,222]
  rules[3]: AtRule[227,268] name="media" name[228,233] block[240,268]
    prelude[0]: Whitespace[233,234] value=" "
    prelude[1]: Ident[234,239] value="print"
    prelude[2]: Whitespace[239,240] value=" "
    rules: QualifiedRule[242,266] block[245,266]
      prelude[0]: Delim[242,243] value="."
      prelude[1]: Ident[243,244] value="t"
      prelude[2]: Whitespace[244,245] value=" "
      declarations: Declaration[247,265] name="top" important name[247,250] value[252,253]
        value: Number[252,253] value=0 integer value[252,253]
  rules[4]: QualifiedRule[269,332] block[272,332]
    prelude[0]: Delim[269,270] value="."
    prelude[1]: Ident[270,271] value="x"
    prelude[2]: Whitespace[271,272] value=" "
    rules[0]: QualifiedRule[275,288] block[277,288]
      prelude[0]: Ident[275,276] value="a"
      prelude[1]: Whitespace[276,277] value=" "
      declarations: Declaration[279,287] name="left" name[279,283] value[285,286]
        value: Number[285,286] value=0 integer value[285,286]
    rules[1]: QualifiedRule[290,307] block[293,307]
      prelude[0]: Delim[290,291] value="."
      prelude[1]: Ident[291,292] value="y"
      prelude[2]: Whitespace[292,293] value=" "
      declarations: Declaration[295,306] name="color" name[295,300] value[302,305]
        value: Ident[302,305] value="red"
    rules[2]: QualifiedRule[309,330] block[311,330]
      prelude[0]: Ident[309,310] value="a"
      prelude[1]: Whitespace[310,311] value=" "
      declarations[0]: Declaration[313,320] name="left" name[313,317] value[319,320]
        value: Number[319,320] value=0 integer value[319,320]
      declarations[1]: Declaration[322,329] name="top" name[322,325] value[327,328]
        value: Number[327,328] value=0 integer value[327,328]
  rules[5]: QualifiedRule[333,372] block[336,372]
    prelude[0]: Delim[333,334] value="."
    prelude[1]: Ident[334,335] value="x"
    prelude[2]: Whitespace[335,336] value=" "
    rules[0]: QualifiedRule[339,351] block[341,351]
      prelude[0]: Ident[339,340] value="a"
      prelude[1]: Whitespace[340,341] value=" "
      declarations: Declaration[343,350] name="top" name[343,346] value[348,349]
        value: Number[348,349] value=0 integer value[348,349]
    rules[1]: QualifiedRule[353,370] block[356,370]
      prelude[0]: Delim[353,354] value="."
      prelude[1]: Ident[354,355] value="y"
      prelude[2]: Whitespace[355,356] value=" "
      declarations: Declaration[358,369] name="color" name[358,363] value[365,368]
        value: Ident[365,368] value="red"
```

## prints {"mode":"beautify"}: code

```
.r {
  a {
    top: 0 !important;
    top: 1px;
  }
  a {
    color: red;
    top: 0 !important;
  }
  a {
    color: red;
    top: 1px;
  }
}
.s {
  a {
    left: 0;
    top: 0 !important;
  }
  a {
    top: 0 !important;
  }
  a {
    left: 0;
    top: 0;
  }
}
@media print {
  .t {
    top: 0;
  }
}
@media print {
  .t {
    top: 0 !important;
  }
}
.x {
  a {
    left: 0;
  }
  .y {
    color: red;
  }
  a {
    left: 0;
    top: 0;
  }
}
.x {
  a {
    top: 0;
  }
  .y {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
.r{a{top:0!important}a{color:red;top:1px}}.s{a{top:0!important}a{left:0;top:0}}@media print{.t{top:0!important}}.x{a{left:0}}.x{a{top:0}.y{color:red}}
```

## prints {"mode":"copy"}: code

```
.r {
	a { top: 0 !important; top: 1px }
	a { color: red; top: 0 !important }
	a { color: red; top: 1px }
}
.s {
	a { left: 0; top: 0 !important }
	a { top: 0 !important }
	a { left: 0; top: 0 }
}
@media print { .t { top: 0 } }
@media print { .t { top: 0 !important } }
.x {
	a { left: 0 }
	.y { color: red }
	a { left: 0; top: 0 }
}
.x {
	a { top: 0 }
	.y { color: red }
}

```
