## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] semicolon[12,13] delim[13,14] ident[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,28] right-curly-bracket[28,29] whitespace[29,30] delim[30,31] ident[31,32] left-curly-bracket[32,33] ident[33,38] colon[38,39] ident[39,42] semicolon[42,43] delim[43,44] ident[44,45] left-curly-bracket[45,46] ident[46,51] colon[51,52] ident[52,56] right-curly-bracket[56,57] ident[57,62] colon[62,63] ident[63,68] semicolon[68,69] delim[69,70] ident[70,71] left-curly-bracket[71,72] ident[72,77] colon[77,78] ident[78,82] right-curly-bracket[82,83] right-curly-bracket[83,84] whitespace[84,85] delim[85,86] ident[86,87] left-curly-bracket[87,88] ident[88,90] colon[90,91] number[91,92]integer semicolon[92,93] ident[93,95] colon[95,96] number[96,97]integer semicolon[97,98] ident[98,100] colon[100,101] number[101,102]integer semicolon[102,103] ident[103,105] colon[105,106] number[106,107]integer semicolon[107,108] ident[108,110] colon[110,111] number[111,112]integer semicolon[112,113] ident[113,115] colon[115,116] number[116,117]integer semicolon[117,118] ident[118,120] colon[120,121] number[121,122]integer semicolon[122,123] ident[123,125] colon[125,126] number[126,127]integer semicolon[127,128] ident[128,130] colon[130,131] number[131,132]integer semicolon[132,133] ident[133,135] colon[135,136] number[136,137]integer semicolon[137,138] ident[138,141] colon[141,142] number[142,143]integer semicolon[143,144] ident[144,147] colon[147,148] number[148,149]integer semicolon[149,150] ident[150,153] colon[153,154] number[154,155]integer semicolon[155,156] ident[156,159] colon[159,160] number[160,161]integer semicolon[161,162] ident[162,165] colon[165,166] number[166,167]integer semicolon[167,168] ident[168,171] colon[171,172] number[172,173]integer semicolon[173,174] ident[174,177] colon[177,178] number[178,179]integer semicolon[179,180] ident[180,183] colon[183,184] number[184,185]integer semicolon[185,186] ident[186,189] colon[189,190] number[190,191]integer semicolon[191,192] ident[192,195] colon[195,196] number[196,197]integer semicolon[197,198] ident[198,201] colon[201,202] number[202,203]integer semicolon[203,204] ident[204,207] colon[207,208] number[208,209]integer semicolon[209,210] ident[210,213] colon[213,214] number[214,215]integer semicolon[215,216] ident[216,219] colon[219,220] number[220,221]integer semicolon[221,222] ident[222,225] colon[225,226] number[226,227]integer semicolon[227,228] ident[228,231] colon[231,232] number[232,233]integer semicolon[233,234] ident[234,237] colon[237,238] number[238,239]integer semicolon[239,240] ident[240,243] colon[243,244] number[244,245]integer semicolon[245,246] ident[246,249] colon[249,250] number[250,251]integer semicolon[251,252] ident[252,255] colon[255,256] number[256,257]integer semicolon[257,258] ident[258,261] colon[261,262] number[262,263]integer semicolon[263,264] ident[264,267] colon[267,268] number[268,269]integer semicolon[269,270] ident[270,273] colon[273,274] number[274,275]integer semicolon[275,276] ident[276,279] colon[279,280] number[280,281]integer semicolon[281,282] ident[282,285] colon[285,286] number[286,287]integer semicolon[287,288] ident[288,291] colon[291,292] number[292,293]integer semicolon[293,294] ident[294,297] colon[297,298] number[298,299]integer semicolon[299,300] ident[300,303] colon[303,304] number[304,305]integer semicolon[305,306] ident[306,309] colon[309,310] number[310,311]integer semicolon[311,312] ident[312,315] colon[315,316] number[316,317]integer semicolon[317,318] ident[318,323] colon[323,324] ident[324,327] semicolon[327,328] delim[328,329] ident[329,330] left-curly-bracket[330,331] ident[331,336] colon[336,337] ident[337,341] right-curly-bracket[341,342] ident[342,347] colon[347,348] ident[348,353] semicolon[353,354] delim[354,355] ident[355,356] left-curly-bracket[356,357] ident[357,362] colon[362,363] ident[363,367] right-curly-bracket[367,368] right-curly-bracket[368,369] whitespace[369,370] end=370
```

## parses: tree

```
Stylesheet[0,370]
  rules[0]: QualifiedRule[0,29] block[2,29]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
    declarations[1]: Declaration[17,28] name="color" name[17,22] value[23,28]
      value: Ident[23,28] value="green"
    rules: QualifiedRule[13,17] block[15,17]
      prelude[0]: Delim[13,14] value="."
      prelude[1]: Ident[14,15] value="b"
  rules[1]: QualifiedRule[30,84] block[32,84]
    prelude[0]: Delim[30,31] value="."
    prelude[1]: Ident[31,32] value="d"
    declarations[0]: Declaration[33,42] name="color" name[33,38] value[39,42]
      value: Ident[39,42] value="red"
    declarations[1]: Declaration[57,68] name="color" name[57,62] value[63,68]
      value: Ident[63,68] value="green"
    rules[0]: QualifiedRule[43,57] block[45,57]
      prelude[0]: Delim[43,44] value="."
      prelude[1]: Ident[44,45] value="b"
      declarations: Declaration[46,56] name="color" name[46,51] value[52,56]
        value: Ident[52,56] value="blue"
    rules[1]: QualifiedRule[69,83] block[71,83]
      prelude[0]: Delim[69,70] value="."
      prelude[1]: Ident[70,71] value="b"
      declarations: Declaration[72,82] name="color" name[72,77] value[78,82]
        value: Ident[78,82] value="blue"
  rules[2]: QualifiedRule[85,369] block[87,369]
    prelude[0]: Delim[85,86] value="."
    prelude[1]: Ident[86,87] value="c"
    declarations[0]: Declaration[88,92] name="x0" name[88,90] value[91,92]
      value: Number[91,92] value=1 integer value[91,92]
    declarations[1]: Declaration[93,97] name="x1" name[93,95] value[96,97]
      value: Number[96,97] value=1 integer value[96,97]
    declarations[2]: Declaration[98,102] name="x2" name[98,100] value[101,102]
      value: Number[101,102] value=1 integer value[101,102]
    declarations[3]: Declaration[103,107] name="x3" name[103,105] value[106,107]
      value: Number[106,107] value=1 integer value[106,107]
    declarations[4]: Declaration[108,112] name="x4" name[108,110] value[111,112]
      value: Number[111,112] value=1 integer value[111,112]
    declarations[5]: Declaration[113,117] name="x5" name[113,115] value[116,117]
      value: Number[116,117] value=1 integer value[116,117]
    declarations[6]: Declaration[118,122] name="x6" name[118,120] value[121,122]
      value: Number[121,122] value=1 integer value[121,122]
    declarations[7]: Declaration[123,127] name="x7" name[123,125] value[126,127]
      value: Number[126,127] value=1 integer value[126,127]
    declarations[8]: Declaration[128,132] name="x8" name[128,130] value[131,132]
      value: Number[131,132] value=1 integer value[131,132]
    declarations[9]: Declaration[133,137] name="x9" name[133,135] value[136,137]
      value: Number[136,137] value=1 integer value[136,137]
    declarations[10]: Declaration[138,143] name="x10" name[138,141] value[142,143]
      value: Number[142,143] value=1 integer value[142,143]
    declarations[11]: Declaration[144,149] name="x11" name[144,147] value[148,149]
      value: Number[148,149] value=1 integer value[148,149]
    declarations[12]: Declaration[150,155] name="x12" name[150,153] value[154,155]
      value: Number[154,155] value=1 integer value[154,155]
    declarations[13]: Declaration[156,161] name="x13" name[156,159] value[160,161]
      value: Number[160,161] value=1 integer value[160,161]
    declarations[14]: Declaration[162,167] name="x14" name[162,165] value[166,167]
      value: Number[166,167] value=1 integer value[166,167]
    declarations[15]: Declaration[168,173] name="x15" name[168,171] value[172,173]
      value: Number[172,173] value=1 integer value[172,173]
    declarations[16]: Declaration[174,179] name="x16" name[174,177] value[178,179]
      value: Number[178,179] value=1 integer value[178,179]
    declarations[17]: Declaration[180,185] name="x17" name[180,183] value[184,185]
      value: Number[184,185] value=1 integer value[184,185]
    declarations[18]: Declaration[186,191] name="x18" name[186,189] value[190,191]
      value: Number[190,191] value=1 integer value[190,191]
    declarations[19]: Declaration[192,197] name="x19" name[192,195] value[196,197]
      value: Number[196,197] value=1 integer value[196,197]
    declarations[20]: Declaration[198,203] name="x20" name[198,201] value[202,203]
      value: Number[202,203] value=1 integer value[202,203]
    declarations[21]: Declaration[204,209] name="x21" name[204,207] value[208,209]
      value: Number[208,209] value=1 integer value[208,209]
    declarations[22]: Declaration[210,215] name="x22" name[210,213] value[214,215]
      value: Number[214,215] value=1 integer value[214,215]
    declarations[23]: Declaration[216,221] name="x23" name[216,219] value[220,221]
      value: Number[220,221] value=1 integer value[220,221]
    declarations[24]: Declaration[222,227] name="x24" name[222,225] value[226,227]
      value: Number[226,227] value=1 integer value[226,227]
    declarations[25]: Declaration[228,233] name="x25" name[228,231] value[232,233]
      value: Number[232,233] value=1 integer value[232,233]
    declarations[26]: Declaration[234,239] name="x26" name[234,237] value[238,239]
      value: Number[238,239] value=1 integer value[238,239]
    declarations[27]: Declaration[240,245] name="x27" name[240,243] value[244,245]
      value: Number[244,245] value=1 integer value[244,245]
    declarations[28]: Declaration[246,251] name="x28" name[246,249] value[250,251]
      value: Number[250,251] value=1 integer value[250,251]
    declarations[29]: Declaration[252,257] name="x29" name[252,255] value[256,257]
      value: Number[256,257] value=1 integer value[256,257]
    declarations[30]: Declaration[258,263] name="x30" name[258,261] value[262,263]
      value: Number[262,263] value=1 integer value[262,263]
    declarations[31]: Declaration[264,269] name="x31" name[264,267] value[268,269]
      value: Number[268,269] value=1 integer value[268,269]
    declarations[32]: Declaration[270,275] name="x32" name[270,273] value[274,275]
      value: Number[274,275] value=1 integer value[274,275]
    declarations[33]: Declaration[276,281] name="x33" name[276,279] value[280,281]
      value: Number[280,281] value=1 integer value[280,281]
    declarations[34]: Declaration[282,287] name="x34" name[282,285] value[286,287]
      value: Number[286,287] value=1 integer value[286,287]
    declarations[35]: Declaration[288,293] name="x35" name[288,291] value[292,293]
      value: Number[292,293] value=1 integer value[292,293]
    declarations[36]: Declaration[294,299] name="x36" name[294,297] value[298,299]
      value: Number[298,299] value=1 integer value[298,299]
    declarations[37]: Declaration[300,305] name="x37" name[300,303] value[304,305]
      value: Number[304,305] value=1 integer value[304,305]
    declarations[38]: Declaration[306,311] name="x38" name[306,309] value[310,311]
      value: Number[310,311] value=1 integer value[310,311]
    declarations[39]: Declaration[312,317] name="x39" name[312,315] value[316,317]
      value: Number[316,317] value=1 integer value[316,317]
    declarations[40]: Declaration[318,327] name="color" name[318,323] value[324,327]
      value: Ident[324,327] value="red"
    declarations[41]: Declaration[342,353] name="color" name[342,347] value[348,353]
      value: Ident[348,353] value="green"
    rules[0]: QualifiedRule[328,342] block[330,342]
      prelude[0]: Delim[328,329] value="."
      prelude[1]: Ident[329,330] value="b"
      declarations: Declaration[331,341] name="color" name[331,336] value[337,341]
        value: Ident[337,341] value="blue"
    rules[1]: QualifiedRule[354,368] block[356,368]
      prelude[0]: Delim[354,355] value="."
      prelude[1]: Ident[355,356] value="b"
      declarations: Declaration[357,367] name="color" name[357,362] value[363,367]
        value: Ident[363,367] value="blue"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
  .b {
  }
  color: green;
}
.d {
  color: red;
  .b {
    color: blue;
  }
  color: green;
  .b {
    color: blue;
  }
}
.c {
  x0: 1;
  x1: 1;
  x2: 1;
  x3: 1;
  x4: 1;
  x5: 1;
  x6: 1;
  x7: 1;
  x8: 1;
  x9: 1;
  x10: 1;
  x11: 1;
  x12: 1;
  x13: 1;
  x14: 1;
  x15: 1;
  x16: 1;
  x17: 1;
  x18: 1;
  x19: 1;
  x20: 1;
  x21: 1;
  x22: 1;
  x23: 1;
  x24: 1;
  x25: 1;
  x26: 1;
  x27: 1;
  x28: 1;
  x29: 1;
  x30: 1;
  x31: 1;
  x32: 1;
  x33: 1;
  x34: 1;
  x35: 1;
  x36: 1;
  x37: 1;
  x38: 1;
  x39: 1;
  color: red;
  .b {
    color: blue;
  }
  color: green;
  .b {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
.a{color:green}.d{color:green;.b{color:blue}}.c{x0:1;x1:1;x2:1;x3:1;x4:1;x5:1;x6:1;x7:1;x8:1;x9:1;x10:1;x11:1;x12:1;x13:1;x14:1;x15:1;x16:1;x17:1;x18:1;x19:1;x20:1;x21:1;x22:1;x23:1;x24:1;x25:1;x26:1;x27:1;x28:1;x29:1;x30:1;x31:1;x32:1;x33:1;x34:1;x35:1;x36:1;x37:1;x38:1;x39:1;color:green;.b{color:blue}}
```

## prints {"mode":"copy"}: code

```
.a{color:red;.b{}color:green}
.d{color:red;.b{color:blue}color:green;.b{color:blue}}
.c{x0:1;x1:1;x2:1;x3:1;x4:1;x5:1;x6:1;x7:1;x8:1;x9:1;x10:1;x11:1;x12:1;x13:1;x14:1;x15:1;x16:1;x17:1;x18:1;x19:1;x20:1;x21:1;x22:1;x23:1;x24:1;x25:1;x26:1;x27:1;x28:1;x29:1;x30:1;x31:1;x32:1;x33:1;x34:1;x35:1;x36:1;x37:1;x38:1;x39:1;color:red;.b{color:blue}color:green;.b{color:blue}}

```
