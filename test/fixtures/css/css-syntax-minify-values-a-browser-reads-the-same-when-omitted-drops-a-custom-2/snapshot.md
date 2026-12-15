## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] number[7,8]integer semicolon[8,9] ident[9,13] colon[13,14] number[14,15]integer semicolon[15,16] ident[16,20] colon[20,21] number[21,22]integer semicolon[22,23] ident[23,27] colon[27,28] number[28,29]integer semicolon[29,30] ident[30,34] colon[34,35] number[35,36]integer semicolon[36,37] ident[37,41] colon[41,42] number[42,43]integer semicolon[43,44] ident[44,48] colon[48,49] number[49,50]integer semicolon[50,51] ident[51,55] colon[55,56] number[56,57]integer semicolon[57,58] ident[58,62] colon[62,63] number[63,64]integer semicolon[64,65] ident[65,69] colon[69,70] number[70,71]integer semicolon[71,72] ident[72,77] colon[77,78] number[78,80]integer semicolon[80,81] ident[81,86] colon[86,87] number[87,89]integer semicolon[89,90] ident[90,95] colon[95,96] number[96,98]integer semicolon[98,99] ident[99,104] colon[104,105] number[105,107]integer semicolon[107,108] ident[108,113] colon[113,114] number[114,116]integer semicolon[116,117] ident[117,122] colon[122,123] number[123,125]integer semicolon[125,126] ident[126,131] colon[131,132] number[132,134]integer semicolon[134,135] ident[135,140] colon[140,141] number[141,143]integer semicolon[143,144] ident[144,149] colon[149,150] number[150,152]integer semicolon[152,153] ident[153,158] colon[158,159] number[159,161]integer semicolon[161,162] ident[162,167] colon[167,168] number[168,170]integer semicolon[170,171] ident[171,176] colon[176,177] number[177,179]integer semicolon[179,180] ident[180,185] colon[185,186] number[186,188]integer semicolon[188,189] ident[189,194] colon[194,195] number[195,197]integer semicolon[197,198] ident[198,203] colon[203,204] number[204,206]integer semicolon[206,207] ident[207,212] colon[212,213] number[213,215]integer semicolon[215,216] ident[216,221] colon[221,222] number[222,224]integer semicolon[224,225] ident[225,230] colon[230,231] number[231,233]integer semicolon[233,234] ident[234,239] colon[239,240] number[240,242]integer semicolon[242,243] ident[243,248] colon[248,249] number[249,251]integer semicolon[251,252] ident[252,257] colon[257,258] number[258,260]integer semicolon[260,261] ident[261,266] colon[266,267] number[267,269]integer semicolon[269,270] ident[270,275] colon[275,276] number[276,278]integer semicolon[278,279] ident[279,284] colon[284,285] number[285,287]integer semicolon[287,288] ident[288,293] colon[293,294] number[294,296]integer semicolon[296,297] ident[297,302] colon[302,303] number[303,305]integer semicolon[305,306] ident[306,311] colon[311,312] number[312,314]integer semicolon[314,315] ident[315,320] colon[320,321] number[321,323]integer semicolon[323,324] ident[324,329] colon[329,330] number[330,332]integer semicolon[332,333] ident[333,338] colon[338,339] number[339,341]integer semicolon[341,342] ident[342,345] colon[345,346] number[346,347]integer right-curly-bracket[347,348] end=348
```

## parses: tree

```
Stylesheet[0,348]
  rules: QualifiedRule[0,348] block[1,348]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,8] name="--v0" name[2,6] value[7,8]
      value: Number[7,8] value=0 integer value[7,8]
    declarations[1]: Declaration[9,15] name="--v1" name[9,13] value[14,15]
      value: Number[14,15] value=1 integer value[14,15]
    declarations[2]: Declaration[16,22] name="--v2" name[16,20] value[21,22]
      value: Number[21,22] value=2 integer value[21,22]
    declarations[3]: Declaration[23,29] name="--v3" name[23,27] value[28,29]
      value: Number[28,29] value=3 integer value[28,29]
    declarations[4]: Declaration[30,36] name="--v4" name[30,34] value[35,36]
      value: Number[35,36] value=4 integer value[35,36]
    declarations[5]: Declaration[37,43] name="--v5" name[37,41] value[42,43]
      value: Number[42,43] value=5 integer value[42,43]
    declarations[6]: Declaration[44,50] name="--v6" name[44,48] value[49,50]
      value: Number[49,50] value=6 integer value[49,50]
    declarations[7]: Declaration[51,57] name="--v7" name[51,55] value[56,57]
      value: Number[56,57] value=7 integer value[56,57]
    declarations[8]: Declaration[58,64] name="--v8" name[58,62] value[63,64]
      value: Number[63,64] value=8 integer value[63,64]
    declarations[9]: Declaration[65,71] name="--v9" name[65,69] value[70,71]
      value: Number[70,71] value=9 integer value[70,71]
    declarations[10]: Declaration[72,80] name="--v10" name[72,77] value[78,80]
      value: Number[78,80] value=10 integer value[78,80]
    declarations[11]: Declaration[81,89] name="--v11" name[81,86] value[87,89]
      value: Number[87,89] value=11 integer value[87,89]
    declarations[12]: Declaration[90,98] name="--v12" name[90,95] value[96,98]
      value: Number[96,98] value=12 integer value[96,98]
    declarations[13]: Declaration[99,107] name="--v13" name[99,104] value[105,107]
      value: Number[105,107] value=13 integer value[105,107]
    declarations[14]: Declaration[108,116] name="--v14" name[108,113] value[114,116]
      value: Number[114,116] value=14 integer value[114,116]
    declarations[15]: Declaration[117,125] name="--v15" name[117,122] value[123,125]
      value: Number[123,125] value=15 integer value[123,125]
    declarations[16]: Declaration[126,134] name="--v16" name[126,131] value[132,134]
      value: Number[132,134] value=16 integer value[132,134]
    declarations[17]: Declaration[135,143] name="--v17" name[135,140] value[141,143]
      value: Number[141,143] value=17 integer value[141,143]
    declarations[18]: Declaration[144,152] name="--v18" name[144,149] value[150,152]
      value: Number[150,152] value=18 integer value[150,152]
    declarations[19]: Declaration[153,161] name="--v19" name[153,158] value[159,161]
      value: Number[159,161] value=19 integer value[159,161]
    declarations[20]: Declaration[162,170] name="--v20" name[162,167] value[168,170]
      value: Number[168,170] value=20 integer value[168,170]
    declarations[21]: Declaration[171,179] name="--v21" name[171,176] value[177,179]
      value: Number[177,179] value=21 integer value[177,179]
    declarations[22]: Declaration[180,188] name="--v22" name[180,185] value[186,188]
      value: Number[186,188] value=22 integer value[186,188]
    declarations[23]: Declaration[189,197] name="--v23" name[189,194] value[195,197]
      value: Number[195,197] value=23 integer value[195,197]
    declarations[24]: Declaration[198,206] name="--v24" name[198,203] value[204,206]
      value: Number[204,206] value=24 integer value[204,206]
    declarations[25]: Declaration[207,215] name="--v25" name[207,212] value[213,215]
      value: Number[213,215] value=25 integer value[213,215]
    declarations[26]: Declaration[216,224] name="--v26" name[216,221] value[222,224]
      value: Number[222,224] value=26 integer value[222,224]
    declarations[27]: Declaration[225,233] name="--v27" name[225,230] value[231,233]
      value: Number[231,233] value=27 integer value[231,233]
    declarations[28]: Declaration[234,242] name="--v28" name[234,239] value[240,242]
      value: Number[240,242] value=28 integer value[240,242]
    declarations[29]: Declaration[243,251] name="--v29" name[243,248] value[249,251]
      value: Number[249,251] value=29 integer value[249,251]
    declarations[30]: Declaration[252,260] name="--v30" name[252,257] value[258,260]
      value: Number[258,260] value=30 integer value[258,260]
    declarations[31]: Declaration[261,269] name="--v31" name[261,266] value[267,269]
      value: Number[267,269] value=31 integer value[267,269]
    declarations[32]: Declaration[270,278] name="--v32" name[270,275] value[276,278]
      value: Number[276,278] value=32 integer value[276,278]
    declarations[33]: Declaration[279,287] name="--v33" name[279,284] value[285,287]
      value: Number[285,287] value=33 integer value[285,287]
    declarations[34]: Declaration[288,296] name="--v34" name[288,293] value[294,296]
      value: Number[294,296] value=34 integer value[294,296]
    declarations[35]: Declaration[297,305] name="--v35" name[297,302] value[303,305]
      value: Number[303,305] value=35 integer value[303,305]
    declarations[36]: Declaration[306,314] name="--v36" name[306,311] value[312,314]
      value: Number[312,314] value=36 integer value[312,314]
    declarations[37]: Declaration[315,323] name="--v37" name[315,320] value[321,323]
      value: Number[321,323] value=37 integer value[321,323]
    declarations[38]: Declaration[324,332] name="--v38" name[324,329] value[330,332]
      value: Number[330,332] value=38 integer value[330,332]
    declarations[39]: Declaration[333,341] name="--v39" name[333,338] value[339,341]
      value: Number[339,341] value=39 integer value[339,341]
    declarations[40]: Declaration[342,347] name="--l" name[342,345] value[346,347]
      value: Number[346,347] value=2 integer value[346,347]
```

## prints {"mode":"beautify"}: code

```
a {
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
a{--v0:0;--v1:1;--v2:2;--v3:3;--v4:4;--v5:5;--v6:6;--v7:7;--v8:8;--v9:9;--v10:10;--v11:11;--v12:12;--v13:13;--v14:14;--v15:15;--v16:16;--v17:17;--v18:18;--v19:19;--v20:20;--v21:21;--v22:22;--v23:23;--v24:24;--v25:25;--v26:26;--v27:27;--v28:28;--v29:29;--v30:30;--v31:31;--v32:32;--v33:33;--v34:34;--v35:35;--v36:36;--v37:37;--v38:38;--v39:39;--l:2}
```

## prints {"mode":"copy"}: code

```
a{--v0:0;--v1:1;--v2:2;--v3:3;--v4:4;--v5:5;--v6:6;--v7:7;--v8:8;--v9:9;--v10:10;--v11:11;--v12:12;--v13:13;--v14:14;--v15:15;--v16:16;--v17:17;--v18:18;--v19:19;--v20:20;--v21:21;--v22:22;--v23:23;--v24:24;--v25:25;--v26:26;--v27:27;--v28:28;--v29:29;--v30:30;--v31:31;--v32:32;--v33:33;--v34:34;--v35:35;--v36:36;--v37:37;--v38:38;--v39:39;--l:2}
```
