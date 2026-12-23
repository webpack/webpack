## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] number[8,9]integer number[9,11]integer number[11,13]integer semicolon[13,14] ident[14,20] colon[20,21] percentage[21,23|21,22]integer percentage[23,26|23,25]integer dimension[26,30|26,28|28,30]integer semicolon[30,31] ident[31,36] colon[36,37] number[37,38]integer dimension[38,42|38,40|40,42]integer comma[42,43] number[43,46]number number[46,48]number semicolon[48,49] ident[49,54] colon[54,55] function[55,60|55,59] percentage[60,62|60,61]integer dimension[62,66|62,64|64,66]integer right-parenthesis[66,67] semicolon[67,68] ident[68,73] colon[73,74] function[74,79|74,78] left-parenthesis[79,80] percentage[80,82|80,81]integer number[82,84]integer right-parenthesis[84,85] whitespace[85,86] delim[86,87] whitespace[87,88] dimension[88,91|88,89|89,91]integer right-parenthesis[91,92] right-curly-bracket[92,93] whitespace[93,94] ident[94,95] left-curly-bracket[95,96] ident[96,97] colon[97,98] left-parenthesis[98,99] number[99,100]integer number[100,102]integer right-parenthesis[102,103] semicolon[103,104] ident[104,105] colon[105,106] left-square-bracket[106,107] ident[107,108] whitespace[108,109] number[109,110]integer number[110,112]integer right-square-bracket[112,113] semicolon[113,114] ident[114,117] colon[117,118] number[118,119]integer number[119,121]integer semicolon[121,122] ident[122,125] colon[125,126] function[126,128|126,127] number[128,129]integer number[129,131]integer right-parenthesis[131,132] semicolon[132,133] ident[133,138] colon[138,139] function[139,143|139,142] ident[143,146] comma[146,147] number[147,148]integer number[148,150]integer number[150,152]integer right-parenthesis[152,153] semicolon[153,154] ident[154,160] colon[160,161] ident[161,167] colon[167,168] function[168,170|168,169] ident[170,171] delim[171,172] number[172,173]integer number[173,175]integer right-parenthesis[175,176] right-curly-bracket[176,177] whitespace[177,178] ident[178,179] left-curly-bracket[179,180] ident[180,181] colon[181,182] number[182,183]integer comment[183,187|185,185|183,185]/* number[187,188]integer semicolon[188,189] ident[189,190] colon[190,191] function[191,193|191,192] number[193,194]integer comment[194,199|196,197|194,196]/* number[199,201]integer right-parenthesis[201,202] semicolon[202,203] ident[203,204] colon[204,205] ident[205,206] number[206,208]integer number[208,210]integer right-curly-bracket[210,211] whitespace[211,212] at-keyword[212,221|213,221] whitespace[221,222] left-parenthesis[222,223] ident[223,228] colon[228,229] number[229,230]integer number[230,232]integer number[232,234]integer right-parenthesis[234,235] left-curly-bracket[235,236] ident[236,237] left-curly-bracket[237,238] ident[238,239] colon[239,240] ident[240,241] right-curly-bracket[241,242] right-curly-bracket[242,243] whitespace[243,244] at-keyword[244,253|245,253] whitespace[253,254] left-parenthesis[254,255] ident[255,268] colon[268,269] ident[269,270] number[270,273]integer number[273,276]integer comma[276,277] ident[277,278] number[278,280]integer number[280,282]integer right-parenthesis[282,283] left-curly-bracket[283,284] ident[284,285] left-curly-bracket[285,286] ident[286,287] colon[287,288] ident[288,289] right-curly-bracket[289,290] right-curly-bracket[290,291] whitespace[291,292] at-keyword[292,301|293,301] whitespace[301,302] left-parenthesis[302,303] ident[303,316] colon[316,317] ident[317,318] number[318,321]integer number[321,324]integer comment[324,332|326,330|324,326]/* right-parenthesis[332,333] left-curly-bracket[333,334] ident[334,335] left-curly-bracket[335,336] ident[336,337] colon[337,338] ident[338,339] right-curly-bracket[339,340] right-curly-bracket[340,341] whitespace[341,342] at-keyword[342,352|343,352] left-curly-bracket[352,353] ident[353,366] colon[366,367] ident[367,368] number[368,371]integer number[371,374]integer comma[374,375] ident[375,376] number[376,378]integer dimension[378,381|378,380|380,381]integer right-curly-bracket[381,382] whitespace[382,383] at-keyword[383,388|384,388] whitespace[388,389] colon[389,390] function[390,394|390,393] dimension[394,396|394,395|395,396]integer number[396,398]integer right-parenthesis[398,399] left-curly-bracket[399,400] ident[400,406] colon[406,407] number[407,408]integer dimension[408,412|408,410|410,412]integer right-curly-bracket[412,413] whitespace[413,414] at-keyword[414,418|415,418] whitespace[418,419] number[419,420]integer number[420,422]integer left-curly-bracket[422,423] ident[423,424] colon[424,425] ident[425,426] right-curly-bracket[426,427] whitespace[427,428] end=428
```

## parses: tree

```
Stylesheet[0,428]
  rules[0]: QualifiedRule[0,93] block[1,93]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,13] name="scale" name[2,7] value[8,13]
      value[0]: Number[8,9] value=1 integer value[8,9]
      value[1]: Number[9,11] value=-1 integer value[9,11]
      value[2]: Number[11,13] value=-1 integer value[11,13]
    declarations[1]: Declaration[14,30] name="margin" name[14,20] value[21,30]
      value[0]: Percentage[21,23] value=1 integer value[21,22]
      value[1]: Percentage[23,26] value=-2 integer value[23,25]
      value[2]: Dimension[26,30] name="px" value=3 integer name[28,30] value[26,28]
    declarations[2]: Declaration[31,48] name="inset" name[31,36] value[37,48]
      value[0]: Number[37,38] value=0 integer value[37,38]
      value[1]: Dimension[38,42] name="px" value=-1 integer name[40,42] value[38,40]
      value[2]: Comma[42,43] value=","
      value[3]: Number[43,46] value=1.5 value[43,46]
      value[4]: Number[46,48] value=0.5 value[46,48]
    declarations[3]: Declaration[49,67] name="width" name[49,54] value[55,67]
      value: Function[55,67] name="calc" name[55,59]
        value[0]: Percentage[60,62] value=5 integer value[60,61]
        value[1]: Dimension[62,66] name="px" value=-1 integer name[64,66] value[62,64]
    declarations[4]: Declaration[68,92] name="width" name[68,73] value[74,92]
      value: Function[74,92] name="calc" name[74,78]
        value[0]: SimpleBlock[79,85] value="("
          value[0]: Percentage[80,82] value=1 integer value[80,81]
          value[1]: Number[82,84] value=-1 integer value[82,84]
        value[1]: Whitespace[85,86] value=" "
        value[2]: Delim[86,87] value="+"
        value[3]: Whitespace[87,88] value=" "
        value[4]: Dimension[88,91] name="px" value=2 integer name[89,91] value[88,89]
  rules[1]: QualifiedRule[94,177] block[95,177]
    prelude: Ident[94,95] value="b"
    declarations[0]: Declaration[96,103] name="x" name[96,97] value[98,103]
      value: SimpleBlock[98,103] value="("
        value[0]: Number[99,100] value=1 integer value[99,100]
        value[1]: Number[100,102] value=-1 integer value[100,102]
    declarations[1]: Declaration[104,113] name="y" name[104,105] value[106,113]
      value: SimpleBlock[106,113] value="["
        value[0]: Ident[107,108] value="a"
        value[1]: Whitespace[108,109] value=" "
        value[2]: Number[109,110] value=1 integer value[109,110]
        value[3]: Number[110,112] value=-1 integer value[110,112]
    declarations[2]: Declaration[114,121] name="--x" name[114,117] value[118,121]
      value[0]: Number[118,119] value=1 integer value[118,119]
      value[1]: Number[119,121] value=-1 integer value[119,121]
    declarations[3]: Declaration[122,132] name="--y" name[122,125] value[126,132]
      value: Function[126,132] name="f" name[126,127]
        value[0]: Number[128,129] value=1 integer value[128,129]
        value[1]: Number[129,131] value=-1 integer value[129,131]
    declarations[4]: Declaration[133,153] name="scale" name[133,138] value[139,153]
      value: Function[139,153] name="var" name[139,142]
        value[0]: Ident[143,146] value="--x"
        value[1]: Comma[146,147] value=","
        value[2]: Number[147,148] value=1 integer value[147,148]
        value[3]: Number[148,150] value=-1 integer value[148,150]
        value[4]: Number[150,152] value=-1 integer value[150,152]
    declarations[5]: Declaration[154,176] name="filter" name[154,160] value[161,176]
      value[0]: Ident[161,167] value="progid"
      value[1]: Colon[167,168] value=":"
      value[2]: Function[168,176] name="X" name[168,169]
        value[0]: Ident[170,171] value="a"
        value[1]: Delim[171,172] value="="
        value[2]: Number[172,173] value=1 integer value[172,173]
        value[3]: Number[173,175] value=-1 integer value[173,175]
  rules[2]: QualifiedRule[178,211] block[179,211]
    prelude: Ident[178,179] value="c"
    declarations[0]: Declaration[180,188] name="x" name[180,181] value[182,188]
      value[0]: Number[182,183] value=1 integer value[182,183]
      value[1]: Number[187,188] value=2 integer value[187,188]
    declarations[1]: Declaration[189,202] name="x" name[189,190] value[191,202]
      value: Function[191,202] name="f" name[191,192]
        value[0]: Number[193,194] value=1 integer value[193,194]
        value[1]: Number[199,201] value=-1 integer value[199,201]
    declarations[2]: Declaration[203,210] name="x" name[203,204] value[205,210]
      value[0]: Ident[205,206] value="u"
      value[1]: Number[206,208] value=1 integer value[206,208]
      value[2]: Number[208,210] value=-5 integer value[208,210]
  rules[3]: AtRule[212,243] name="supports" name[213,221] block[235,243]
    prelude[0]: Whitespace[221,222] value=" "
    prelude[1]: SimpleBlock[222,235] value="("
      value[0]: Ident[223,228] value="scale"
      value[1]: Colon[228,229] value=":"
      value[2]: Number[229,230] value=1 integer value[229,230]
      value[3]: Number[230,232] value=-1 integer value[230,232]
      value[4]: Number[232,234] value=-1 integer value[232,234]
    rules: QualifiedRule[236,242] block[237,242]
      prelude: Ident[236,237] value="a"
      declarations: Declaration[238,241] name="b" name[238,239] value[240,241]
        value: Ident[240,241] value="c"
  rules[4]: AtRule[244,291] name="supports" name[245,253] block[283,291]
    prelude[0]: Whitespace[253,254] value=" "
    prelude[1]: SimpleBlock[254,283] value="("
      value[0]: Ident[255,268] value="unicode-range"
      value[1]: Colon[268,269] value=":"
      value[2]: Ident[269,270] value="U"
      value[3]: Number[270,273] value=26 integer value[270,273]
      value[4]: Number[273,276] value=-30 integer value[273,276]
      value[5]: Comma[276,277] value=","
      value[6]: Ident[277,278] value="u"
      value[7]: Number[278,280] value=1 integer value[278,280]
      value[8]: Number[280,282] value=-2 integer value[280,282]
    rules: QualifiedRule[284,290] block[285,290]
      prelude: Ident[284,285] value="a"
      declarations: Declaration[286,289] name="b" name[286,287] value[288,289]
        value: Ident[288,289] value="c"
  rules[5]: AtRule[292,341] name="supports" name[293,301] block[333,341]
    prelude[0]: Whitespace[301,302] value=" "
    prelude[1]: SimpleBlock[302,333] value="("
      value[0]: Ident[303,316] value="unicode-range"
      value[1]: Colon[316,317] value=":"
      value[2]: Ident[317,318] value="U"
      value[3]: Number[318,321] value=26 integer value[318,321]
      value[4]: Number[321,324] value=-30 integer value[321,324]
    rules: QualifiedRule[334,340] block[335,340]
      prelude: Ident[334,335] value="a"
      declarations: Declaration[336,339] name="b" name[336,337] value[338,339]
        value: Ident[338,339] value="c"
  rules[6]: AtRule[342,382] name="font-face" name[343,352] block[352,382]
    declarations: Declaration[353,381] name="unicode-range" name[353,366] value[367,381]
      value[0]: Ident[367,368] value="U"
      value[1]: Number[368,371] value=26 integer value[368,371]
      value[2]: Number[371,374] value=-30 integer value[371,374]
      value[3]: Comma[374,375] value=","
      value[4]: Ident[375,376] value="U"
      value[5]: Number[376,378] value=0 integer value[376,378]
      value[6]: Dimension[378,381] name="F" value=-7 integer name[380,381] value[378,380]
  rules[7]: AtRule[383,413] name="page" name[384,388] block[399,413]
    prelude[0]: Whitespace[388,389] value=" "
    prelude[1]: Colon[389,390] value=":"
    prelude[2]: Function[390,399] name="nth" name[390,393]
      value[0]: Dimension[394,396] name="n" value=2 integer name[395,396] value[394,395]
      value[1]: Number[396,398] value=1 integer value[396,398]
    declarations: Declaration[400,412] name="margin" name[400,406] value[407,412]
      value[0]: Number[407,408] value=0 integer value[407,408]
      value[1]: Dimension[408,412] name="px" value=-1 integer name[410,412] value[408,410]
  rules[8]: AtRule[414,427] name="foo" name[415,418] block[422,427]
    prelude[0]: Whitespace[418,419] value=" "
    prelude[1]: Number[419,420] value=1 integer value[419,420]
    prelude[2]: Number[420,422] value=-1 integer value[420,422]
    declarations: Declaration[423,426] name="a" name[423,424] value[425,426]
      value: Ident[425,426] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  scale: 1 -1 -1;
  margin: 1% -2% +3px;
  inset:
    0 -1px,
    1.5 0.5;
  width: calc(5% -1px);
  width: calc((1% -1) + 2px);
}
b {
  x: (1 -1);
  y: [a 1 -1];
  --x: 1-1;
  --y: f(1 -1);
  scale: var(--x, 1 -1 -1);
  filter: progid:X(a=1-1);
}
c {
  x: 1/**/2;
  x: f(1 /*c*/ -1);
  x: u+1-5;
}
@supports (scale: 1 -1 -1) {
  a {
    b: c;
  }
}
@supports (unicode-range: U+26-30, u+1-2) {
  a {
    b: c;
  }
}
@supports (unicode-range: U+26-30 /*! c */) {
  a {
    b: c;
  }
}
@font-face {
  unicode-range: U+26-30,U+0-7F;
}
@page :nth(2n+1) {
  margin: 0 -1px;
}
@foo 1-1 {
  a: b;
}

```

## prints {"mode":"minify"}: code

```
a{width:calc(5%-1px);width:calc((1%-1) + 2px);margin:1%-2%3px;inset:0-1px,1.5 .5;scale:1-1-1}b{x:(1-1);y:[a 1-1];--x:1-1;--y:f(1-1);filter:progid:X(a=1-1);scale:var(--x,1-1-1)}c{x:1 2;x:f(1-1);x:u 1-5}@supports(scale:1-1-1){a{b:c}}@supports(unicode-range:U+26-30,u+1-2){a{b:c}}@supports(unicode-range:U+26-30){a{b:c}}/*! c */@font-face{unicode-range:U+26-30,U+0-7F}@page :nth(2n+1){margin:0-1px}@foo 1-1{a:b}
```

## prints {"mode":"copy"}: code

```
a{scale:1-1-1;margin:1%-2%+3px;inset:0-1px,1.5.5;width:calc(5%-1px);width:calc((1%-1) + 2px)}
b{x:(1-1);y:[a 1-1];--x:1-1;--y:f(1-1);scale:var(--x,1-1-1);filter:progid:X(a=1-1)}
c{x:1/**/2;x:f(1/*c*/-1);x:u+1-5}
@supports (scale:1-1-1){a{b:c}}
@supports (unicode-range:U+26-30,u+1-2){a{b:c}}
@supports (unicode-range:U+26-30/*! c */){a{b:c}}
@font-face{unicode-range:U+26-30,U+0-7F}
@page :nth(2n+1){margin:0-1px}
@foo 1-1{a:b}

```
