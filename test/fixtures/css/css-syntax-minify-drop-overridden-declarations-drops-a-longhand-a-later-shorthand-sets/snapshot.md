## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] dimension[16,19|16,17|17,19]integer semicolon[19,20] whitespace[20,21] ident[21,26] colon[26,27] whitespace[27,28] ident[28,31] semicolon[31,32] whitespace[32,33] ident[33,39] colon[39,40] whitespace[40,41] number[41,42]integer whitespace[42,43] ident[43,47] whitespace[47,48] right-curly-bracket[48,49] whitespace[49,50] ident[50,51] whitespace[51,52] left-curly-bracket[52,53] whitespace[53,54] ident[54,66] colon[66,67] whitespace[67,68] dimension[68,71|68,69|69,71]integer semicolon[71,72] whitespace[72,73] ident[73,80] colon[80,81] whitespace[81,82] dimension[82,85|82,83|83,85]integer whitespace[85,86] dimension[86,89|86,87|87,89]integer whitespace[89,90] right-curly-bracket[90,91] whitespace[91,92] ident[92,93] whitespace[93,94] left-curly-bracket[94,95] whitespace[95,96] ident[96,106] colon[106,107] whitespace[107,108] dimension[108,111|108,109|109,111]integer whitespace[111,112] delim[112,113] ident[113,122] semicolon[122,123] whitespace[123,124] ident[124,130] colon[130,131] whitespace[131,132] number[132,133]integer whitespace[133,134] right-curly-bracket[134,135] whitespace[135,136] ident[136,137] whitespace[137,138] left-curly-bracket[138,139] whitespace[139,140] ident[140,151] colon[151,152] whitespace[152,153] dimension[153,156|153,154|154,156]integer semicolon[156,157] whitespace[157,158] ident[158,165] colon[165,166] whitespace[166,167] dimension[167,171|167,169|169,171]integer whitespace[171,172] right-curly-bracket[172,173] whitespace[173,174] ident[174,175] whitespace[175,176] left-curly-bracket[176,177] whitespace[177,178] ident[178,188] colon[188,189] whitespace[189,190] dimension[190,193|190,191|191,193]integer semicolon[193,194] whitespace[194,195] ident[195,201] colon[201,202] whitespace[202,203] dimension[203,207|203,204|204,207]integer whitespace[207,208] right-curly-bracket[208,209] whitespace[209,210] ident[210,211] whitespace[211,212] left-curly-bracket[212,213] whitespace[213,214] ident[214,220] colon[220,221] whitespace[221,222] dimension[222,225|222,223|223,225]integer semicolon[225,226] whitespace[226,227] ident[227,233] colon[233,234] whitespace[234,235] number[235,236]integer whitespace[236,237] right-curly-bracket[237,238] whitespace[238,239] ident[239,240] whitespace[240,241] left-curly-bracket[241,242] whitespace[242,243] ident[243,253] colon[253,254] whitespace[254,255] dimension[255,258|255,256|256,258]integer semicolon[258,259] whitespace[259,260] delim[260,261] whitespace[261,262] delim[262,263] ident[263,264] whitespace[264,265] left-curly-bracket[265,266] whitespace[266,267] ident[267,270] colon[270,271] whitespace[271,272] number[272,273]integer whitespace[273,274] right-curly-bracket[274,275] whitespace[275,276] ident[276,282] colon[282,283] whitespace[283,284] number[284,285]integer whitespace[285,286] right-curly-bracket[286,287] whitespace[287,288] at-keyword[288,298|289,298] whitespace[298,299] ident[299,300] whitespace[300,301] left-curly-bracket[301,302] whitespace[302,303] percentage[303,305|303,304]integer whitespace[305,306] left-curly-bracket[306,307] whitespace[307,308] ident[308,318] colon[318,319] whitespace[319,320] dimension[320,323|320,321|321,323]integer semicolon[323,324] whitespace[324,325] ident[325,331] colon[331,332] whitespace[332,333] number[333,334]integer whitespace[334,335] delim[335,336] ident[336,345] whitespace[345,346] right-curly-bracket[346,347] whitespace[347,348] right-curly-bracket[348,349] whitespace[349,350] ident[350,351] whitespace[351,352] left-curly-bracket[352,353] whitespace[353,354] ident[354,366] colon[366,367] whitespace[367,368] dimension[368,371|368,369|369,371]integer semicolon[371,372] whitespace[372,373] ident[373,380] colon[380,381] whitespace[381,382] number[382,383]integer delim[383,384] ident[384,386] whitespace[386,387] right-curly-bracket[387,388] whitespace[388,389] end=389
```

## parses: tree

```
Stylesheet[0,389]
  rules[0]: QualifiedRule[0,49] block[2,49]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,19] name="margin-top" name[4,14] value[16,19]
      value: Dimension[16,19] name="px" value=1 integer name[17,19] value[16,17]
    declarations[1]: Declaration[21,31] name="color" name[21,26] value[28,31]
      value: Ident[28,31] value="red"
    declarations[2]: Declaration[33,48] name="margin" name[33,39] value[41,47]
      value[0]: Number[41,42] value=0 integer value[41,42]
      value[1]: Whitespace[42,43] value=" "
      value[2]: Ident[43,47] value="auto"
  rules[1]: QualifiedRule[50,91] block[52,91]
    prelude[0]: Ident[50,51] value="b"
    prelude[1]: Whitespace[51,52] value=" "
    declarations[0]: Declaration[54,71] name="padding-left" name[54,66] value[68,71]
      value: Dimension[68,71] name="em" value=1 integer name[69,71] value[68,69]
    declarations[1]: Declaration[73,90] name="padding" name[73,80] value[82,89]
      value[0]: Dimension[82,85] name="px" value=2 integer name[83,85] value[82,83]
      value[1]: Whitespace[85,86] value=" "
      value[2]: Dimension[86,89] name="px" value=4 integer name[87,89] value[86,87]
  rules[2]: QualifiedRule[92,135] block[94,135]
    prelude[0]: Ident[92,93] value="c"
    prelude[1]: Whitespace[93,94] value=" "
    declarations[0]: Declaration[96,122] name="margin-top" important name[96,106] value[108,111]
      value: Dimension[108,111] name="px" value=1 integer name[109,111] value[108,109]
    declarations[1]: Declaration[124,134] name="margin" name[124,130] value[132,133]
      value: Number[132,133] value=0 integer value[132,133]
  rules[3]: QualifiedRule[136,173] block[138,173]
    prelude[0]: Ident[136,137] value="d"
    prelude[1]: Whitespace[137,138] value=" "
    declarations[0]: Declaration[140,156] name="padding-top" name[140,151] value[153,156]
      value: Dimension[153,156] name="px" value=1 integer name[154,156] value[153,154]
    declarations[1]: Declaration[158,172] name="padding" name[158,165] value[167,171]
      value: Dimension[167,171] name="px" value=-1 integer name[169,171] value[167,169]
  rules[4]: QualifiedRule[174,209] block[176,209]
    prelude[0]: Ident[174,175] value="e"
    prelude[1]: Whitespace[175,176] value=" "
    declarations[0]: Declaration[178,193] name="margin-top" name[178,188] value[190,193]
      value: Dimension[190,193] name="px" value=1 integer name[191,193] value[190,191]
    declarations[1]: Declaration[195,208] name="margin" name[195,201] value[203,207]
      value: Dimension[203,207] name="dvh" value=1 integer name[204,207] value[203,204]
  rules[5]: QualifiedRule[210,238] block[212,238]
    prelude[0]: Ident[210,211] value="f"
    prelude[1]: Whitespace[211,212] value=" "
    declarations[0]: Declaration[214,225] name="margin" name[214,220] value[222,225]
      value: Dimension[222,225] name="px" value=1 integer name[223,225] value[222,223]
    declarations[1]: Declaration[227,237] name="margin" name[227,233] value[235,236]
      value: Number[235,236] value=0 integer value[235,236]
  rules[6]: QualifiedRule[239,287] block[241,287]
    prelude[0]: Ident[239,240] value="g"
    prelude[1]: Whitespace[240,241] value=" "
    declarations[0]: Declaration[243,258] name="margin-top" name[243,253] value[255,258]
      value: Dimension[255,258] name="px" value=1 integer name[256,258] value[255,256]
    declarations[1]: Declaration[276,286] name="margin" name[276,282] value[284,285]
      value: Number[284,285] value=0 integer value[284,285]
    rules: QualifiedRule[260,275] block[265,275]
      prelude[0]: Delim[260,261] value="&"
      prelude[1]: Whitespace[261,262] value=" "
      prelude[2]: Delim[262,263] value="."
      prelude[3]: Ident[263,264] value="h"
      prelude[4]: Whitespace[264,265] value=" "
      declarations: Declaration[267,274] name="top" name[267,270] value[272,273]
        value: Number[272,273] value=0 integer value[272,273]
  rules[7]: AtRule[288,349] name="keyframes" name[289,298] block[301,349]
    prelude[0]: Whitespace[298,299] value=" "
    prelude[1]: Ident[299,300] value="k"
    prelude[2]: Whitespace[300,301] value=" "
    rules: QualifiedRule[303,347] block[306,347]
      prelude[0]: Percentage[303,305] value=0 integer value[303,304]
      prelude[1]: Whitespace[305,306] value=" "
      declarations[0]: Declaration[308,323] name="margin-top" name[308,318] value[320,323]
        value: Dimension[320,323] name="px" value=1 integer name[321,323] value[320,321]
      declarations[1]: Declaration[325,346] name="margin" important name[325,331] value[333,334]
        value: Number[333,334] value=0 integer value[333,334]
  rules[8]: QualifiedRule[350,388] block[352,388]
    prelude[0]: Ident[350,351] value="h"
    prelude[1]: Whitespace[351,352] value=" "
    declarations[0]: Declaration[354,371] name="padding-left" name[354,366] value[368,371]
      value: Dimension[368,371] name="px" value=8 integer name[369,371] value[368,369]
    declarations[1]: Declaration[373,387] name="padding" name[373,380] value[382,386]
      value[0]: Number[382,383] value=1 integer value[382,383]
      value[1]: Delim[383,384] value="."
      value[2]: Ident[384,386] value="px"
```

## prints {"mode":"beautify"}: code

```
a {
  margin-top: 1px;
  color: red;
  margin: 0 auto;
}
b {
  padding-left: 1em;
  padding: 2px 4px;
}
c {
  margin-top: 1px !important;
  margin: 0;
}
d {
  padding-top: 1px;
  padding: -1px;
}
e {
  margin-top: 1px;
  margin: 1dvh;
}
f {
  margin: 1px;
  margin: 0;
}
g {
  margin-top: 1px;
  & .h {
    top: 0;
  }
  margin: 0;
}
@keyframes k {
  0% {
    margin-top: 1px;
    margin: 0 !important;
  }
}
h {
  padding-left: 8px;
  padding: 1.px;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;margin-top:1px;margin:0 auto}b{padding-left:1em;padding:2px 4px}c{margin-top:1px!important;margin:0}d{padding-top:1px;padding:-1px}e{margin-top:1px;margin:1dvh}f{margin:1px;margin:0}g{margin-top:1px;& .h{top:0}margin:0}@keyframes k{0%{margin-top:1px;margin:0!important}}h{padding-left:8px;padding:1.px}
```

## prints {"mode":"minify","dropOverriddenDeclarations":true}: code

```
a{color:red;margin:0 auto}b{padding:2px 4px}c{margin-top:1px!important;margin:0}d{padding-top:1px;padding:-1px}e{margin-top:1px;margin:1dvh}f{margin:0}g{margin-top:1px;& .h{top:0}margin:0}@keyframes k{0%{margin-top:1px;margin:0!important}}h{padding-left:8px;padding:1.px}
```

## prints {"mode":"copy"}: code

```
a { margin-top: 1px; color: red; margin: 0 auto }
b { padding-left: 1em; padding: 2px 4px }
c { margin-top: 1px !important; margin: 0 }
d { padding-top: 1px; padding: -1px }
e { margin-top: 1px; margin: 1dvh }
f { margin: 1px; margin: 0 }
g { margin-top: 1px; & .h { top: 0 } margin: 0 }
@keyframes k { 0% { margin-top: 1px; margin: 0 !important } }
h { padding-left: 8px; padding: 1.px }

```
