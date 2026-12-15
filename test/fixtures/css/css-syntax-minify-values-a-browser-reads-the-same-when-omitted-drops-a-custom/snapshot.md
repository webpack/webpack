## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,7]integer semicolon[7,8] ident[8,12] colon[12,13] number[13,14]integer semicolon[14,15] ident[15,19] colon[19,20] number[20,21]integer semicolon[21,22] ident[22,26] colon[26,27] number[27,28]integer semicolon[28,29] ident[29,33] colon[33,34] number[34,35]integer semicolon[35,36] ident[36,40] colon[40,41] number[41,42]integer semicolon[42,43] ident[43,47] colon[47,48] number[48,49]integer semicolon[49,50] ident[50,54] colon[54,55] number[55,56]integer semicolon[56,57] ident[57,61] colon[61,62] number[62,63]integer semicolon[63,64] ident[64,68] colon[68,69] number[69,70]integer semicolon[70,71] ident[71,75] colon[75,76] number[76,77]integer semicolon[77,78] ident[78,83] colon[83,84] number[84,86]integer semicolon[86,87] ident[87,92] colon[92,93] number[93,95]integer semicolon[95,96] ident[96,101] colon[101,102] number[102,104]integer semicolon[104,105] ident[105,110] colon[110,111] number[111,113]integer semicolon[113,114] ident[114,119] colon[119,120] number[120,122]integer semicolon[122,123] ident[123,128] colon[128,129] number[129,131]integer semicolon[131,132] ident[132,137] colon[137,138] number[138,140]integer semicolon[140,141] ident[141,146] colon[146,147] number[147,149]integer semicolon[149,150] ident[150,155] colon[155,156] number[156,158]integer semicolon[158,159] ident[159,164] colon[164,165] number[165,167]integer semicolon[167,168] ident[168,173] colon[173,174] number[174,176]integer semicolon[176,177] ident[177,182] colon[182,183] number[183,185]integer semicolon[185,186] ident[186,191] colon[191,192] number[192,194]integer semicolon[194,195] ident[195,200] colon[200,201] number[201,203]integer semicolon[203,204] ident[204,209] colon[209,210] number[210,212]integer semicolon[212,213] ident[213,218] colon[218,219] number[219,221]integer semicolon[221,222] ident[222,227] colon[227,228] number[228,230]integer semicolon[230,231] ident[231,236] colon[236,237] number[237,239]integer semicolon[239,240] ident[240,245] colon[245,246] number[246,248]integer semicolon[248,249] ident[249,254] colon[254,255] number[255,257]integer semicolon[257,258] ident[258,263] colon[263,264] number[264,266]integer semicolon[266,267] ident[267,272] colon[272,273] number[273,275]integer semicolon[275,276] ident[276,281] colon[281,282] number[282,284]integer semicolon[284,285] ident[285,290] colon[290,291] number[291,293]integer semicolon[293,294] ident[294,299] colon[299,300] number[300,302]integer semicolon[302,303] ident[303,308] colon[308,309] number[309,311]integer semicolon[311,312] ident[312,317] colon[317,318] number[318,320]integer semicolon[320,321] ident[321,326] colon[326,327] number[327,329]integer semicolon[329,330] ident[330,335] colon[335,336] number[336,338]integer semicolon[338,339] ident[339,344] colon[344,345] number[345,347]integer semicolon[347,348] ident[348,351] colon[351,352] number[352,353]integer right-curly-bracket[353,354] end=354
```

## parses: tree

```
Stylesheet[0,354]
  rules: QualifiedRule[0,354] block[1,354]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,7] name="--l" name[2,5] value[6,7]
      value: Number[6,7] value=1 integer value[6,7]
    declarations[1]: Declaration[8,14] name="--v0" name[8,12] value[13,14]
      value: Number[13,14] value=0 integer value[13,14]
    declarations[2]: Declaration[15,21] name="--v1" name[15,19] value[20,21]
      value: Number[20,21] value=1 integer value[20,21]
    declarations[3]: Declaration[22,28] name="--v2" name[22,26] value[27,28]
      value: Number[27,28] value=2 integer value[27,28]
    declarations[4]: Declaration[29,35] name="--v3" name[29,33] value[34,35]
      value: Number[34,35] value=3 integer value[34,35]
    declarations[5]: Declaration[36,42] name="--v4" name[36,40] value[41,42]
      value: Number[41,42] value=4 integer value[41,42]
    declarations[6]: Declaration[43,49] name="--v5" name[43,47] value[48,49]
      value: Number[48,49] value=5 integer value[48,49]
    declarations[7]: Declaration[50,56] name="--v6" name[50,54] value[55,56]
      value: Number[55,56] value=6 integer value[55,56]
    declarations[8]: Declaration[57,63] name="--v7" name[57,61] value[62,63]
      value: Number[62,63] value=7 integer value[62,63]
    declarations[9]: Declaration[64,70] name="--v8" name[64,68] value[69,70]
      value: Number[69,70] value=8 integer value[69,70]
    declarations[10]: Declaration[71,77] name="--v9" name[71,75] value[76,77]
      value: Number[76,77] value=9 integer value[76,77]
    declarations[11]: Declaration[78,86] name="--v10" name[78,83] value[84,86]
      value: Number[84,86] value=10 integer value[84,86]
    declarations[12]: Declaration[87,95] name="--v11" name[87,92] value[93,95]
      value: Number[93,95] value=11 integer value[93,95]
    declarations[13]: Declaration[96,104] name="--v12" name[96,101] value[102,104]
      value: Number[102,104] value=12 integer value[102,104]
    declarations[14]: Declaration[105,113] name="--v13" name[105,110] value[111,113]
      value: Number[111,113] value=13 integer value[111,113]
    declarations[15]: Declaration[114,122] name="--v14" name[114,119] value[120,122]
      value: Number[120,122] value=14 integer value[120,122]
    declarations[16]: Declaration[123,131] name="--v15" name[123,128] value[129,131]
      value: Number[129,131] value=15 integer value[129,131]
    declarations[17]: Declaration[132,140] name="--v16" name[132,137] value[138,140]
      value: Number[138,140] value=16 integer value[138,140]
    declarations[18]: Declaration[141,149] name="--v17" name[141,146] value[147,149]
      value: Number[147,149] value=17 integer value[147,149]
    declarations[19]: Declaration[150,158] name="--v18" name[150,155] value[156,158]
      value: Number[156,158] value=18 integer value[156,158]
    declarations[20]: Declaration[159,167] name="--v19" name[159,164] value[165,167]
      value: Number[165,167] value=19 integer value[165,167]
    declarations[21]: Declaration[168,176] name="--v20" name[168,173] value[174,176]
      value: Number[174,176] value=20 integer value[174,176]
    declarations[22]: Declaration[177,185] name="--v21" name[177,182] value[183,185]
      value: Number[183,185] value=21 integer value[183,185]
    declarations[23]: Declaration[186,194] name="--v22" name[186,191] value[192,194]
      value: Number[192,194] value=22 integer value[192,194]
    declarations[24]: Declaration[195,203] name="--v23" name[195,200] value[201,203]
      value: Number[201,203] value=23 integer value[201,203]
    declarations[25]: Declaration[204,212] name="--v24" name[204,209] value[210,212]
      value: Number[210,212] value=24 integer value[210,212]
    declarations[26]: Declaration[213,221] name="--v25" name[213,218] value[219,221]
      value: Number[219,221] value=25 integer value[219,221]
    declarations[27]: Declaration[222,230] name="--v26" name[222,227] value[228,230]
      value: Number[228,230] value=26 integer value[228,230]
    declarations[28]: Declaration[231,239] name="--v27" name[231,236] value[237,239]
      value: Number[237,239] value=27 integer value[237,239]
    declarations[29]: Declaration[240,248] name="--v28" name[240,245] value[246,248]
      value: Number[246,248] value=28 integer value[246,248]
    declarations[30]: Declaration[249,257] name="--v29" name[249,254] value[255,257]
      value: Number[255,257] value=29 integer value[255,257]
    declarations[31]: Declaration[258,266] name="--v30" name[258,263] value[264,266]
      value: Number[264,266] value=30 integer value[264,266]
    declarations[32]: Declaration[267,275] name="--v31" name[267,272] value[273,275]
      value: Number[273,275] value=31 integer value[273,275]
    declarations[33]: Declaration[276,284] name="--v32" name[276,281] value[282,284]
      value: Number[282,284] value=32 integer value[282,284]
    declarations[34]: Declaration[285,293] name="--v33" name[285,290] value[291,293]
      value: Number[291,293] value=33 integer value[291,293]
    declarations[35]: Declaration[294,302] name="--v34" name[294,299] value[300,302]
      value: Number[300,302] value=34 integer value[300,302]
    declarations[36]: Declaration[303,311] name="--v35" name[303,308] value[309,311]
      value: Number[309,311] value=35 integer value[309,311]
    declarations[37]: Declaration[312,320] name="--v36" name[312,317] value[318,320]
      value: Number[318,320] value=36 integer value[318,320]
    declarations[38]: Declaration[321,329] name="--v37" name[321,326] value[327,329]
      value: Number[327,329] value=37 integer value[327,329]
    declarations[39]: Declaration[330,338] name="--v38" name[330,335] value[336,338]
      value: Number[336,338] value=38 integer value[336,338]
    declarations[40]: Declaration[339,347] name="--v39" name[339,344] value[345,347]
      value: Number[345,347] value=39 integer value[345,347]
    declarations[41]: Declaration[348,353] name="--l" name[348,351] value[352,353]
      value: Number[352,353] value=2 integer value[352,353]
```

## prints {"mode":"beautify"}: code

```
a {
  --l: 1;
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
a{--l:1;--v0:0;--v1:1;--v2:2;--v3:3;--v4:4;--v5:5;--v6:6;--v7:7;--v8:8;--v9:9;--v10:10;--v11:11;--v12:12;--v13:13;--v14:14;--v15:15;--v16:16;--v17:17;--v18:18;--v19:19;--v20:20;--v21:21;--v22:22;--v23:23;--v24:24;--v25:25;--v26:26;--v27:27;--v28:28;--v29:29;--v30:30;--v31:31;--v32:32;--v33:33;--v34:34;--v35:35;--v36:36;--v37:37;--v38:38;--v39:39;--l:2}
```
