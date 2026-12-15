## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,7]integer delim[7,8] ident[8,17] semicolon[17,18] ident[18,22] colon[22,23] number[23,24]integer semicolon[24,25] ident[25,29] colon[29,30] number[30,31]integer semicolon[31,32] ident[32,36] colon[36,37] number[37,38]integer semicolon[38,39] ident[39,43] colon[43,44] number[44,45]integer semicolon[45,46] ident[46,50] colon[50,51] number[51,52]integer semicolon[52,53] ident[53,57] colon[57,58] number[58,59]integer semicolon[59,60] ident[60,64] colon[64,65] number[65,66]integer semicolon[66,67] ident[67,71] colon[71,72] number[72,73]integer semicolon[73,74] ident[74,78] colon[78,79] number[79,80]integer semicolon[80,81] ident[81,85] colon[85,86] number[86,87]integer semicolon[87,88] ident[88,93] colon[93,94] number[94,96]integer semicolon[96,97] ident[97,102] colon[102,103] number[103,105]integer semicolon[105,106] ident[106,111] colon[111,112] number[112,114]integer semicolon[114,115] ident[115,120] colon[120,121] number[121,123]integer semicolon[123,124] ident[124,129] colon[129,130] number[130,132]integer semicolon[132,133] ident[133,138] colon[138,139] number[139,141]integer semicolon[141,142] ident[142,147] colon[147,148] number[148,150]integer semicolon[150,151] ident[151,156] colon[156,157] number[157,159]integer semicolon[159,160] ident[160,165] colon[165,166] number[166,168]integer semicolon[168,169] ident[169,174] colon[174,175] number[175,177]integer semicolon[177,178] ident[178,183] colon[183,184] number[184,186]integer semicolon[186,187] ident[187,192] colon[192,193] number[193,195]integer semicolon[195,196] ident[196,201] colon[201,202] number[202,204]integer semicolon[204,205] ident[205,210] colon[210,211] number[211,213]integer semicolon[213,214] ident[214,219] colon[219,220] number[220,222]integer semicolon[222,223] ident[223,228] colon[228,229] number[229,231]integer semicolon[231,232] ident[232,237] colon[237,238] number[238,240]integer semicolon[240,241] ident[241,246] colon[246,247] number[247,249]integer semicolon[249,250] ident[250,255] colon[255,256] number[256,258]integer semicolon[258,259] ident[259,264] colon[264,265] number[265,267]integer semicolon[267,268] ident[268,273] colon[273,274] number[274,276]integer semicolon[276,277] ident[277,282] colon[282,283] number[283,285]integer semicolon[285,286] ident[286,291] colon[291,292] number[292,294]integer semicolon[294,295] ident[295,300] colon[300,301] number[301,303]integer semicolon[303,304] ident[304,309] colon[309,310] number[310,312]integer semicolon[312,313] ident[313,318] colon[318,319] number[319,321]integer semicolon[321,322] ident[322,327] colon[327,328] number[328,330]integer semicolon[330,331] ident[331,336] colon[336,337] number[337,339]integer semicolon[339,340] ident[340,345] colon[345,346] number[346,348]integer semicolon[348,349] ident[349,354] colon[354,355] number[355,357]integer semicolon[357,358] ident[358,361] colon[361,362] number[362,363]integer right-curly-bracket[363,364] end=364
```

## parses: tree

```
Stylesheet[0,364]
  rules: QualifiedRule[0,364] block[1,364]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,17] name="--l" important name[2,5] value[6,7]
      value: Number[6,7] value=1 integer value[6,7]
    declarations[1]: Declaration[18,24] name="--v0" name[18,22] value[23,24]
      value: Number[23,24] value=0 integer value[23,24]
    declarations[2]: Declaration[25,31] name="--v1" name[25,29] value[30,31]
      value: Number[30,31] value=1 integer value[30,31]
    declarations[3]: Declaration[32,38] name="--v2" name[32,36] value[37,38]
      value: Number[37,38] value=2 integer value[37,38]
    declarations[4]: Declaration[39,45] name="--v3" name[39,43] value[44,45]
      value: Number[44,45] value=3 integer value[44,45]
    declarations[5]: Declaration[46,52] name="--v4" name[46,50] value[51,52]
      value: Number[51,52] value=4 integer value[51,52]
    declarations[6]: Declaration[53,59] name="--v5" name[53,57] value[58,59]
      value: Number[58,59] value=5 integer value[58,59]
    declarations[7]: Declaration[60,66] name="--v6" name[60,64] value[65,66]
      value: Number[65,66] value=6 integer value[65,66]
    declarations[8]: Declaration[67,73] name="--v7" name[67,71] value[72,73]
      value: Number[72,73] value=7 integer value[72,73]
    declarations[9]: Declaration[74,80] name="--v8" name[74,78] value[79,80]
      value: Number[79,80] value=8 integer value[79,80]
    declarations[10]: Declaration[81,87] name="--v9" name[81,85] value[86,87]
      value: Number[86,87] value=9 integer value[86,87]
    declarations[11]: Declaration[88,96] name="--v10" name[88,93] value[94,96]
      value: Number[94,96] value=10 integer value[94,96]
    declarations[12]: Declaration[97,105] name="--v11" name[97,102] value[103,105]
      value: Number[103,105] value=11 integer value[103,105]
    declarations[13]: Declaration[106,114] name="--v12" name[106,111] value[112,114]
      value: Number[112,114] value=12 integer value[112,114]
    declarations[14]: Declaration[115,123] name="--v13" name[115,120] value[121,123]
      value: Number[121,123] value=13 integer value[121,123]
    declarations[15]: Declaration[124,132] name="--v14" name[124,129] value[130,132]
      value: Number[130,132] value=14 integer value[130,132]
    declarations[16]: Declaration[133,141] name="--v15" name[133,138] value[139,141]
      value: Number[139,141] value=15 integer value[139,141]
    declarations[17]: Declaration[142,150] name="--v16" name[142,147] value[148,150]
      value: Number[148,150] value=16 integer value[148,150]
    declarations[18]: Declaration[151,159] name="--v17" name[151,156] value[157,159]
      value: Number[157,159] value=17 integer value[157,159]
    declarations[19]: Declaration[160,168] name="--v18" name[160,165] value[166,168]
      value: Number[166,168] value=18 integer value[166,168]
    declarations[20]: Declaration[169,177] name="--v19" name[169,174] value[175,177]
      value: Number[175,177] value=19 integer value[175,177]
    declarations[21]: Declaration[178,186] name="--v20" name[178,183] value[184,186]
      value: Number[184,186] value=20 integer value[184,186]
    declarations[22]: Declaration[187,195] name="--v21" name[187,192] value[193,195]
      value: Number[193,195] value=21 integer value[193,195]
    declarations[23]: Declaration[196,204] name="--v22" name[196,201] value[202,204]
      value: Number[202,204] value=22 integer value[202,204]
    declarations[24]: Declaration[205,213] name="--v23" name[205,210] value[211,213]
      value: Number[211,213] value=23 integer value[211,213]
    declarations[25]: Declaration[214,222] name="--v24" name[214,219] value[220,222]
      value: Number[220,222] value=24 integer value[220,222]
    declarations[26]: Declaration[223,231] name="--v25" name[223,228] value[229,231]
      value: Number[229,231] value=25 integer value[229,231]
    declarations[27]: Declaration[232,240] name="--v26" name[232,237] value[238,240]
      value: Number[238,240] value=26 integer value[238,240]
    declarations[28]: Declaration[241,249] name="--v27" name[241,246] value[247,249]
      value: Number[247,249] value=27 integer value[247,249]
    declarations[29]: Declaration[250,258] name="--v28" name[250,255] value[256,258]
      value: Number[256,258] value=28 integer value[256,258]
    declarations[30]: Declaration[259,267] name="--v29" name[259,264] value[265,267]
      value: Number[265,267] value=29 integer value[265,267]
    declarations[31]: Declaration[268,276] name="--v30" name[268,273] value[274,276]
      value: Number[274,276] value=30 integer value[274,276]
    declarations[32]: Declaration[277,285] name="--v31" name[277,282] value[283,285]
      value: Number[283,285] value=31 integer value[283,285]
    declarations[33]: Declaration[286,294] name="--v32" name[286,291] value[292,294]
      value: Number[292,294] value=32 integer value[292,294]
    declarations[34]: Declaration[295,303] name="--v33" name[295,300] value[301,303]
      value: Number[301,303] value=33 integer value[301,303]
    declarations[35]: Declaration[304,312] name="--v34" name[304,309] value[310,312]
      value: Number[310,312] value=34 integer value[310,312]
    declarations[36]: Declaration[313,321] name="--v35" name[313,318] value[319,321]
      value: Number[319,321] value=35 integer value[319,321]
    declarations[37]: Declaration[322,330] name="--v36" name[322,327] value[328,330]
      value: Number[328,330] value=36 integer value[328,330]
    declarations[38]: Declaration[331,339] name="--v37" name[331,336] value[337,339]
      value: Number[337,339] value=37 integer value[337,339]
    declarations[39]: Declaration[340,348] name="--v38" name[340,345] value[346,348]
      value: Number[346,348] value=38 integer value[346,348]
    declarations[40]: Declaration[349,357] name="--v39" name[349,354] value[355,357]
      value: Number[355,357] value=39 integer value[355,357]
    declarations[41]: Declaration[358,363] name="--l" name[358,361] value[362,363]
      value: Number[362,363] value=2 integer value[362,363]
```

## prints {"mode":"beautify"}: code

```
a {
  --l: 1 !important;
  --v0: 0;
  --v1: 1;
  --v2: 2;
  --v3: 3;
  --v4: 4;
  --v5: 5;
  --v6: 6;
  --v7: 7;
  --v8: 8;
  --v9: 9;
  --v10: 10;
  --v11: 11;
  --v12: 12;
  --v13: 13;
  --v14: 14;
  --v15: 15;
  --v16: 16;
  --v17: 17;
  --v18: 18;
  --v19: 19;
  --v20: 20;
  --v21: 21;
  --v22: 22;
  --v23: 23;
  --v24: 24;
  --v25: 25;
  --v26: 26;
  --v27: 27;
  --v28: 28;
  --v29: 29;
  --v30: 30;
  --v31: 31;
  --v32: 32;
  --v33: 33;
  --v34: 34;
  --v35: 35;
  --v36: 36;
  --v37: 37;
  --v38: 38;
  --v39: 39;
  --l: 2;
}

```

## prints {"mode":"minify"}: code

```
a{--l:1!important;--v0:0;--v1:1;--v2:2;--v3:3;--v4:4;--v5:5;--v6:6;--v7:7;--v8:8;--v9:9;--v10:10;--v11:11;--v12:12;--v13:13;--v14:14;--v15:15;--v16:16;--v17:17;--v18:18;--v19:19;--v20:20;--v21:21;--v22:22;--v23:23;--v24:24;--v25:25;--v26:26;--v27:27;--v28:28;--v29:29;--v30:30;--v31:31;--v32:32;--v33:33;--v34:34;--v35:35;--v36:36;--v37:37;--v38:38;--v39:39;--l:2}
```

## prints {"mode":"copy"}: code

```
a{--l:1!important;--v0:0;--v1:1;--v2:2;--v3:3;--v4:4;--v5:5;--v6:6;--v7:7;--v8:8;--v9:9;--v10:10;--v11:11;--v12:12;--v13:13;--v14:14;--v15:15;--v16:16;--v17:17;--v18:18;--v19:19;--v20:20;--v21:21;--v22:22;--v23:23;--v24:24;--v25:25;--v26:26;--v27:27;--v28:28;--v29:29;--v30:30;--v31:31;--v32:32;--v33:33;--v34:34;--v35:35;--v36:36;--v37:37;--v38:38;--v39:39;--l:2}
```
