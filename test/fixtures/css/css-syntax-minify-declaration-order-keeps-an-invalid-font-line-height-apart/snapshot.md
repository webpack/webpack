## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,7] colon[7,8] dimension[8,12|8,10|10,12]integer delim[12,13] ident[13,18] whitespace[18,19] ident[19,24] semicolon[24,25] ident[25,36] colon[36,37] number[37,38]integer right-curly-bracket[38,39] delim[39,40] ident[40,41] left-curly-bracket[41,42] ident[42,46] colon[46,47] ident[47,52] whitespace[52,53] dimension[53,57|53,55|55,57]integer whitespace[57,58] ident[58,63] semicolon[63,64] ident[64,75] colon[75,76] number[76,77]integer right-curly-bracket[77,78] delim[78,79] ident[79,80] left-curly-bracket[80,81] ident[81,85] colon[85,86] ident[86,92] whitespace[92,93] ident[93,99] whitespace[99,100] dimension[100,104|100,102|102,104]integer whitespace[104,105] ident[105,110] semicolon[110,111] ident[111,122] colon[122,123] number[123,124]integer right-curly-bracket[124,125] delim[125,126] ident[126,127] left-curly-bracket[127,128] ident[128,132] colon[132,133] number[133,137]integer whitespace[137,138] dimension[138,142|138,140|140,142]integer whitespace[142,143] ident[143,148] semicolon[148,149] ident[149,160] colon[160,161] number[161,162]integer right-curly-bracket[162,163] delim[163,164] ident[164,165] left-curly-bracket[165,166] ident[166,170] colon[170,171] dimension[171,176|171,173|173,176]integer whitespace[176,177] dimension[177,181|177,179|179,181]integer whitespace[181,182] ident[182,187] semicolon[187,188] ident[188,199] colon[199,200] number[200,201]integer right-curly-bracket[201,202] delim[202,203] ident[203,204] left-curly-bracket[204,205] ident[205,209] colon[209,210] ident[210,216] whitespace[216,217] ident[217,223] whitespace[223,224] ident[224,230] whitespace[230,231] ident[231,237] whitespace[237,238] ident[238,244] whitespace[244,245] dimension[245,249|245,247|247,249]integer whitespace[249,250] ident[250,255] semicolon[255,256] ident[256,267] colon[267,268] number[268,269]integer right-curly-bracket[269,270] delim[270,271] ident[271,272] left-curly-bracket[272,273] ident[273,277] colon[277,278] dimension[278,282|278,280|280,282]integer whitespace[282,283] dimension[283,286|283,284|284,286]integer semicolon[286,287] ident[287,298] colon[298,299] number[299,300]integer right-curly-bracket[300,301] delim[301,302] ident[302,303] left-curly-bracket[303,304] ident[304,308] colon[308,309] dimension[309,313|309,311|311,313]integer whitespace[313,314] ident[314,319] comma[319,320] semicolon[320,321] ident[321,332] colon[332,333] number[333,334]integer right-curly-bracket[334,335] delim[335,336] ident[336,337] left-curly-bracket[337,338] ident[338,342] colon[342,343] dimension[343,347|343,345|345,347]integer whitespace[347,348] ident[348,353] comma[353,354] whitespace[354,355] string[355,358|356,357] whitespace[358,359] ident[359,360] semicolon[360,361] ident[361,372] colon[372,373] number[373,374]integer right-curly-bracket[374,375] delim[375,376] ident[376,377] left-curly-bracket[377,378] ident[378,382] colon[382,383] ident[383,390] whitespace[390,391] dimension[391,397|391,394|394,397]integer whitespace[397,398] dimension[398,402|398,400|400,402]integer whitespace[402,403] ident[403,408] semicolon[408,409] ident[409,420] colon[420,421] number[421,422]integer right-curly-bracket[422,423] delim[423,424] ident[424,425] left-curly-bracket[425,426] ident[426,430] colon[430,431] dimension[431,435|431,433|433,435]integer whitespace[435,436] ident[436,443] whitespace[443,444] ident[444,449] semicolon[449,450] ident[450,461] colon[461,462] number[462,463]integer right-curly-bracket[463,464] delim[464,465] ident[465,466] left-curly-bracket[466,467] ident[467,471] colon[471,472] dimension[472,476|472,474|474,476]integer whitespace[476,477] ident[477,484] whitespace[484,485] ident[485,490] semicolon[490,491] ident[491,502] colon[502,503] number[503,504]integer right-curly-bracket[504,505] end=505
```

## parses: tree

```
Stylesheet[0,505]
  rules[0]: QualifiedRule[0,39] block[2,39]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,24] name="font" name[3,7] value[8,24]
      value[0]: Dimension[8,12] name="px" value=16 integer name[10,12] value[8,10]
      value[1]: Delim[12,13] value="/"
      value[2]: Ident[13,18] value="bogus"
      value[3]: Whitespace[18,19] value=" "
      value[4]: Ident[19,24] value="serif"
    declarations[1]: Declaration[25,38] name="line-height" name[25,36] value[37,38]
      value: Number[37,38] value=2 integer value[37,38]
  rules[1]: QualifiedRule[39,78] block[41,78]
    prelude[0]: Delim[39,40] value="."
    prelude[1]: Ident[40,41] value="b"
    declarations[0]: Declaration[42,63] name="font" name[42,46] value[47,63]
      value[0]: Ident[47,52] value="bogus"
      value[1]: Whitespace[52,53] value=" "
      value[2]: Dimension[53,57] name="px" value=16 integer name[55,57] value[53,55]
      value[3]: Whitespace[57,58] value=" "
      value[4]: Ident[58,63] value="serif"
    declarations[1]: Declaration[64,77] name="line-height" name[64,75] value[76,77]
      value: Number[76,77] value=2 integer value[76,77]
  rules[2]: QualifiedRule[78,125] block[80,125]
    prelude[0]: Delim[78,79] value="."
    prelude[1]: Ident[79,80] value="c"
    declarations[0]: Declaration[81,110] name="font" name[81,85] value[86,110]
      value[0]: Ident[86,92] value="italic"
      value[1]: Whitespace[92,93] value=" "
      value[2]: Ident[93,99] value="italic"
      value[3]: Whitespace[99,100] value=" "
      value[4]: Dimension[100,104] name="px" value=16 integer name[102,104] value[100,102]
      value[5]: Whitespace[104,105] value=" "
      value[6]: Ident[105,110] value="serif"
    declarations[1]: Declaration[111,124] name="line-height" name[111,122] value[123,124]
      value: Number[123,124] value=2 integer value[123,124]
  rules[3]: QualifiedRule[125,163] block[127,163]
    prelude[0]: Delim[125,126] value="."
    prelude[1]: Ident[126,127] value="d"
    declarations[0]: Declaration[128,148] name="font" name[128,132] value[133,148]
      value[0]: Number[133,137] value=1001 integer value[133,137]
      value[1]: Whitespace[137,138] value=" "
      value[2]: Dimension[138,142] name="px" value=12 integer name[140,142] value[138,140]
      value[3]: Whitespace[142,143] value=" "
      value[4]: Ident[143,148] value="serif"
    declarations[1]: Declaration[149,162] name="line-height" name[149,160] value[161,162]
      value: Number[161,162] value=2 integer value[161,162]
  rules[4]: QualifiedRule[163,202] block[165,202]
    prelude[0]: Delim[163,164] value="."
    prelude[1]: Ident[164,165] value="e"
    declarations[0]: Declaration[166,187] name="font" name[166,170] value[171,187]
      value[0]: Dimension[171,176] name="deg" value=10 integer name[173,176] value[171,173]
      value[1]: Whitespace[176,177] value=" "
      value[2]: Dimension[177,181] name="px" value=12 integer name[179,181] value[177,179]
      value[3]: Whitespace[181,182] value=" "
      value[4]: Ident[182,187] value="serif"
    declarations[1]: Declaration[188,201] name="line-height" name[188,199] value[200,201]
      value: Number[200,201] value=2 integer value[200,201]
  rules[5]: QualifiedRule[202,270] block[204,270]
    prelude[0]: Delim[202,203] value="."
    prelude[1]: Ident[203,204] value="f"
    declarations[0]: Declaration[205,255] name="font" name[205,209] value[210,255]
      value[0]: Ident[210,216] value="normal"
      value[1]: Whitespace[216,217] value=" "
      value[2]: Ident[217,223] value="normal"
      value[3]: Whitespace[223,224] value=" "
      value[4]: Ident[224,230] value="normal"
      value[5]: Whitespace[230,231] value=" "
      value[6]: Ident[231,237] value="normal"
      value[7]: Whitespace[237,238] value=" "
      value[8]: Ident[238,244] value="normal"
      value[9]: Whitespace[244,245] value=" "
      value[10]: Dimension[245,249] name="px" value=12 integer name[247,249] value[245,247]
      value[11]: Whitespace[249,250] value=" "
      value[12]: Ident[250,255] value="serif"
    declarations[1]: Declaration[256,269] name="line-height" name[256,267] value[268,269]
      value: Number[268,269] value=2 integer value[268,269]
  rules[6]: QualifiedRule[270,301] block[272,301]
    prelude[0]: Delim[270,271] value="."
    prelude[1]: Ident[271,272] value="g"
    declarations[0]: Declaration[273,286] name="font" name[273,277] value[278,286]
      value[0]: Dimension[278,282] name="px" value=16 integer name[280,282] value[278,280]
      value[1]: Whitespace[282,283] value=" "
      value[2]: Dimension[283,286] name="px" value=1 integer name[284,286] value[283,284]
    declarations[1]: Declaration[287,300] name="line-height" name[287,298] value[299,300]
      value: Number[299,300] value=2 integer value[299,300]
  rules[7]: QualifiedRule[301,335] block[303,335]
    prelude[0]: Delim[301,302] value="."
    prelude[1]: Ident[302,303] value="h"
    declarations[0]: Declaration[304,320] name="font" name[304,308] value[309,320]
      value[0]: Dimension[309,313] name="px" value=12 integer name[311,313] value[309,311]
      value[1]: Whitespace[313,314] value=" "
      value[2]: Ident[314,319] value="serif"
      value[3]: Comma[319,320] value=","
    declarations[1]: Declaration[321,334] name="line-height" name[321,332] value[333,334]
      value: Number[333,334] value=2 integer value[333,334]
  rules[8]: QualifiedRule[335,375] block[337,375]
    prelude[0]: Delim[335,336] value="."
    prelude[1]: Ident[336,337] value="i"
    declarations[0]: Declaration[338,360] name="font" name[338,342] value[343,360]
      value[0]: Dimension[343,347] name="px" value=12 integer name[345,347] value[343,345]
      value[1]: Whitespace[347,348] value=" "
      value[2]: Ident[348,353] value="serif"
      value[3]: Comma[353,354] value=","
      value[4]: Whitespace[354,355] value=" "
      value[5]: String[355,358] value="x" value[356,357]
      value[6]: Whitespace[358,359] value=" "
      value[7]: Ident[359,360] value="y"
    declarations[1]: Declaration[361,374] name="line-height" name[361,372] value[373,374]
      value: Number[373,374] value=2 integer value[373,374]
  rules[9]: QualifiedRule[375,423] block[377,423]
    prelude[0]: Delim[375,376] value="."
    prelude[1]: Ident[376,377] value="j"
    declarations[0]: Declaration[378,408] name="font" name[378,382] value[383,408]
      value[0]: Ident[383,390] value="oblique"
      value[1]: Whitespace[390,391] value=" "
      value[2]: Dimension[391,397] name="deg" value=100 integer name[394,397] value[391,394]
      value[3]: Whitespace[397,398] value=" "
      value[4]: Dimension[398,402] name="px" value=12 integer name[400,402] value[398,400]
      value[5]: Whitespace[402,403] value=" "
      value[6]: Ident[403,408] value="serif"
    declarations[1]: Declaration[409,422] name="line-height" name[409,420] value[421,422]
      value: Number[421,422] value=2 integer value[421,422]
  rules[10]: QualifiedRule[423,464] block[425,464]
    prelude[0]: Delim[423,424] value="."
    prelude[1]: Ident[424,425] value="k"
    declarations[0]: Declaration[426,449] name="font" name[426,430] value[431,449]
      value[0]: Dimension[431,435] name="px" value=16 integer name[433,435] value[431,433]
      value[1]: Whitespace[435,436] value=" "
      value[2]: Ident[436,443] value="default"
      value[3]: Whitespace[443,444] value=" "
      value[4]: Ident[444,449] value="serif"
    declarations[1]: Declaration[450,463] name="line-height" name[450,461] value[462,463]
      value: Number[462,463] value=2 integer value[462,463]
  rules[11]: QualifiedRule[464,505] block[466,505]
    prelude[0]: Delim[464,465] value="."
    prelude[1]: Ident[465,466] value="l"
    declarations[0]: Declaration[467,490] name="font" name[467,471] value[472,490]
      value[0]: Dimension[472,476] name="px" value=16 integer name[474,476] value[472,474]
      value[1]: Whitespace[476,477] value=" "
      value[2]: Ident[477,484] value="inherit"
      value[3]: Whitespace[484,485] value=" "
      value[4]: Ident[485,490] value="serif"
    declarations[1]: Declaration[491,504] name="line-height" name[491,502] value[503,504]
      value: Number[503,504] value=2 integer value[503,504]
```

## prints {"mode":"beautify"}: code

```
.a {
  font: 16px/bogus serif;
  line-height: 2;
}
.b {
  font: bogus 16px serif;
  line-height: 2;
}
.c {
  font: italic italic 16px serif;
  line-height: 2;
}
.d {
  font: 1001 12px serif;
  line-height: 2;
}
.e {
  font: 10deg 12px serif;
  line-height: 2;
}
.f {
  font: normal normal normal normal normal 12px serif;
  line-height: 2;
}
.g {
  font: 16px 1px;
  line-height: 2;
}
.h {
  font: 12px serif,;
  line-height: 2;
}
.i {
  font:
    12px serif,
    "x" y;
  line-height: 2;
}
.j {
  font: oblique 100deg 12px serif;
  line-height: 2;
}
.k {
  font: 16px default serif;
  line-height: 2;
}
.l {
  font: 16px inherit serif;
  line-height: 2;
}

```

## prints {"mode":"minify"}: code

```
.a{font:16px/bogus serif;line-height:2}.b{font:bogus 16px serif;line-height:2}.c{font:italic italic 16px serif;line-height:2}.d{font:1001 12px serif;line-height:2}.e{font:10deg 12px serif;line-height:2}.f{font:normal normal normal normal normal 12px serif;line-height:2}.g{font:16px 1px;line-height:2}.h{font:12px serif,;line-height:2}.i{font:12px serif,"x"y;line-height:2}.j{font:oblique 100deg 12px serif;line-height:2}.k{font:16px default serif;line-height:2}.l{font:16px inherit serif;line-height:2}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.a{font:16px/bogus serif;line-height:2}.b{font:bogus 16px serif;line-height:2}.c{font:italic italic 16px serif;line-height:2}.d{font:1001 12px serif;line-height:2}.e{font:10deg 12px serif;line-height:2}.f{font:normal normal normal normal normal 12px serif;line-height:2}.g{font:16px 1px;line-height:2}.h{font:12px serif,;line-height:2}.i{font:12px serif,"x"y;line-height:2}.j{font:oblique 100deg 12px serif;line-height:2}.k{font:16px default serif;line-height:2}.l{font:16px inherit serif;line-height:2}
```

## prints {"mode":"copy"}: code

```
.a{font:16px/bogus serif;line-height:2}.b{font:bogus 16px serif;line-height:2}.c{font:italic italic 16px serif;line-height:2}.d{font:1001 12px serif;line-height:2}.e{font:10deg 12px serif;line-height:2}.f{font:normal normal normal normal normal 12px serif;line-height:2}.g{font:16px 1px;line-height:2}.h{font:12px serif,;line-height:2}.i{font:12px serif, "x" y;line-height:2}.j{font:oblique 100deg 12px serif;line-height:2}.k{font:16px default serif;line-height:2}.l{font:16px inherit serif;line-height:2}
```
