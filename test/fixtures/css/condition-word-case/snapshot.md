## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] whitespace[18,19] dimension[19,22|19,20|20,22]integer right-parenthesis[22,23] whitespace[23,24] ident[24,27] whitespace[27,28] left-parenthesis[28,29] ident[29,34] right-parenthesis[34,35] whitespace[35,36] left-curly-bracket[36,37] whitespace[37,38] ident[38,39] whitespace[39,40] left-curly-bracket[40,41] whitespace[41,42] ident[42,47] colon[47,48] whitespace[48,49] ident[49,52] whitespace[52,53] right-curly-bracket[53,54] whitespace[54,55] right-curly-bracket[55,56] whitespace[56,57] at-keyword[57,63|58,63] whitespace[63,64] left-parenthesis[64,65] ident[65,72] whitespace[72,73] ident[73,78] right-parenthesis[78,79] whitespace[79,80] left-curly-bracket[80,81] whitespace[81,82] ident[82,83] whitespace[83,84] left-curly-bracket[84,85] whitespace[85,86] ident[86,91] colon[91,92] whitespace[92,93] ident[93,96] whitespace[96,97] right-curly-bracket[97,98] whitespace[98,99] right-curly-bracket[99,100] whitespace[100,101] at-keyword[101,107|102,107] whitespace[107,108] left-parenthesis[108,109] ident[109,112] whitespace[112,113] left-parenthesis[113,114] ident[114,119] right-parenthesis[119,120] right-parenthesis[120,121] whitespace[121,122] left-curly-bracket[122,123] whitespace[123,124] ident[124,125] whitespace[125,126] left-curly-bracket[126,127] whitespace[127,128] ident[128,133] colon[133,134] whitespace[134,135] ident[135,138] whitespace[138,139] right-curly-bracket[139,140] whitespace[140,141] right-curly-bracket[141,142] whitespace[142,143] at-keyword[143,149|144,149] whitespace[149,150] left-parenthesis[150,151] dimension[151,154|151,152|152,154]integer whitespace[154,155] delim[155,156] whitespace[156,157] ident[157,162] whitespace[162,163] delim[163,164] delim[164,165] whitespace[165,166] dimension[166,169|166,167|167,169]integer right-parenthesis[169,170] whitespace[170,171] left-curly-bracket[171,172] whitespace[172,173] ident[173,174] whitespace[174,175] left-curly-bracket[175,176] whitespace[176,177] ident[177,182] colon[182,183] whitespace[183,184] ident[184,187] whitespace[187,188] right-curly-bracket[188,189] whitespace[189,190] right-curly-bracket[190,191] whitespace[191,192] at-keyword[192,201|193,201] whitespace[201,202] left-parenthesis[202,203] ident[203,208] whitespace[208,209] ident[209,212] right-parenthesis[212,213] whitespace[213,214] left-curly-bracket[214,215] whitespace[215,216] ident[216,217] whitespace[217,218] left-curly-bracket[218,219] whitespace[219,220] ident[220,225] colon[225,226] whitespace[226,227] ident[227,230] whitespace[230,231] right-curly-bracket[231,232] whitespace[232,233] right-curly-bracket[233,234] whitespace[234,235] at-keyword[235,244|236,244] whitespace[244,245] left-parenthesis[245,246] ident[246,251] colon[251,252] whitespace[252,253] ident[253,256] right-parenthesis[256,257] whitespace[257,258] left-curly-bracket[258,259] whitespace[259,260] ident[260,261] whitespace[261,262] left-curly-bracket[262,263] whitespace[263,264] ident[264,269] colon[269,270] whitespace[270,271] ident[271,274] whitespace[274,275] right-curly-bracket[275,276] whitespace[276,277] right-curly-bracket[277,278] whitespace[278,279] at-keyword[279,289|280,289] whitespace[289,290] ident[290,294] whitespace[294,295] left-parenthesis[295,296] ident[296,301] whitespace[301,302] delim[302,303] whitespace[303,304] dimension[304,307|304,305|305,307]integer right-parenthesis[307,308] whitespace[308,309] left-curly-bracket[309,310] whitespace[310,311] ident[311,312] whitespace[312,313] left-curly-bracket[313,314] whitespace[314,315] ident[315,320] colon[320,321] whitespace[321,322] ident[322,325] whitespace[325,326] right-curly-bracket[326,327] whitespace[327,328] right-curly-bracket[328,329] whitespace[329,330] at-keyword[330,340|331,340] whitespace[340,341] left-parenthesis[341,342] ident[342,349] whitespace[349,350] ident[350,355] right-parenthesis[355,356] whitespace[356,357] left-curly-bracket[357,358] whitespace[358,359] ident[359,360] whitespace[360,361] left-curly-bracket[361,362] whitespace[362,363] ident[363,368] colon[368,369] whitespace[369,370] ident[370,373] whitespace[373,374] right-curly-bracket[374,375] whitespace[375,376] right-curly-bracket[376,377] whitespace[377,378] at-keyword[378,388|379,388] whitespace[388,389] left-parenthesis[389,390] left-parenthesis[390,391] ident[391,392] right-parenthesis[392,393] whitespace[393,394] function[394,398|394,397] ident[398,399] right-parenthesis[399,400] right-parenthesis[400,401] whitespace[401,402] left-curly-bracket[402,403] whitespace[403,404] ident[404,405] whitespace[405,406] left-curly-bracket[406,407] whitespace[407,408] ident[408,413] colon[413,414] whitespace[414,415] ident[415,418] whitespace[418,419] right-curly-bracket[419,420] whitespace[420,421] right-curly-bracket[421,422] whitespace[422,423] end=423
```

## parses: tree

```
Stylesheet[0,423]
  rules[0]: AtRule[0,56] name="media" name[1,6] block[36,56]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,23] value="("
      value[0]: Ident[8,17] value="MIN-WIDTH"
      value[1]: Colon[17,18] value=":"
      value[2]: Whitespace[18,19] value=" "
      value[3]: Dimension[19,22] name="px" value=1 integer name[20,22] value[19,20]
    prelude[2]: Whitespace[23,24] value=" "
    prelude[3]: Ident[24,27] value="and"
    prelude[4]: Whitespace[27,28] value=" "
    prelude[5]: SimpleBlock[28,35] value="("
      value: Ident[29,34] value="COLOR"
    prelude[6]: Whitespace[35,36] value=" "
    rules: QualifiedRule[38,54] block[40,54]
      prelude[0]: Ident[38,39] value="a"
      prelude[1]: Whitespace[39,40] value=" "
      declarations: Declaration[42,53] name="color" name[42,47] value[49,52]
        value: Ident[49,52] value="red"
  rules[1]: AtRule[57,100] name="media" name[58,63] block[80,100]
    prelude[0]: Whitespace[63,64] value=" "
    prelude[1]: SimpleBlock[64,79] value="("
      value[0]: Ident[65,72] value="Unknown"
      value[1]: Whitespace[72,73] value=" "
      value[2]: Ident[73,78] value="Words"
    prelude[2]: Whitespace[79,80] value=" "
    rules: QualifiedRule[82,98] block[84,98]
      prelude[0]: Ident[82,83] value="a"
      prelude[1]: Whitespace[83,84] value=" "
      declarations: Declaration[86,97] name="color" name[86,91] value[93,96]
        value: Ident[93,96] value="red"
  rules[2]: AtRule[101,142] name="media" name[102,107] block[122,142]
    prelude[0]: Whitespace[107,108] value=" "
    prelude[1]: SimpleBlock[108,121] value="("
      value[0]: Ident[109,112] value="NOT"
      value[1]: Whitespace[112,113] value=" "
      value[2]: SimpleBlock[113,120] value="("
        value: Ident[114,119] value="HOVER"
    prelude[2]: Whitespace[121,122] value=" "
    rules: QualifiedRule[124,140] block[126,140]
      prelude[0]: Ident[124,125] value="a"
      prelude[1]: Whitespace[125,126] value=" "
      declarations: Declaration[128,139] name="color" name[128,133] value[135,138]
        value: Ident[135,138] value="red"
  rules[3]: AtRule[143,191] name="media" name[144,149] block[171,191]
    prelude[0]: Whitespace[149,150] value=" "
    prelude[1]: SimpleBlock[150,170] value="("
      value[0]: Dimension[151,154] name="px" value=1 integer name[152,154] value[151,152]
      value[1]: Whitespace[154,155] value=" "
      value[2]: Delim[155,156] value="<"
      value[3]: Whitespace[156,157] value=" "
      value[4]: Ident[157,162] value="WIDTH"
      value[5]: Whitespace[162,163] value=" "
      value[6]: Delim[163,164] value="<"
      value[7]: Delim[164,165] value="="
      value[8]: Whitespace[165,166] value=" "
      value[9]: Dimension[166,169] name="px" value=9 integer name[167,169] value[166,167]
    prelude[2]: Whitespace[170,171] value=" "
    rules: QualifiedRule[173,189] block[175,189]
      prelude[0]: Ident[173,174] value="a"
      prelude[1]: Whitespace[174,175] value=" "
      declarations: Declaration[177,188] name="color" name[177,182] value[184,187]
        value: Ident[184,187] value="red"
  rules[4]: AtRule[192,234] name="supports" name[193,201] block[214,234]
    prelude[0]: Whitespace[201,202] value=" "
    prelude[1]: SimpleBlock[202,213] value="("
      value[0]: Ident[203,208] value="color"
      value[1]: Whitespace[208,209] value=" "
      value[2]: Ident[209,212] value="RED"
    prelude[2]: Whitespace[213,214] value=" "
    rules: QualifiedRule[216,232] block[218,232]
      prelude[0]: Ident[216,217] value="a"
      prelude[1]: Whitespace[217,218] value=" "
      declarations: Declaration[220,231] name="color" name[220,225] value[227,230]
        value: Ident[227,230] value="red"
  rules[5]: AtRule[235,278] name="supports" name[236,244] block[258,278]
    prelude[0]: Whitespace[244,245] value=" "
    prelude[1]: SimpleBlock[245,257] value="("
      value[0]: Ident[246,251] value="COLOR"
      value[1]: Colon[251,252] value=":"
      value[2]: Whitespace[252,253] value=" "
      value[3]: Ident[253,256] value="RED"
    prelude[2]: Whitespace[257,258] value=" "
    rules: QualifiedRule[260,276] block[262,276]
      prelude[0]: Ident[260,261] value="a"
      prelude[1]: Whitespace[261,262] value=" "
      declarations: Declaration[264,275] name="color" name[264,269] value[271,274]
        value: Ident[271,274] value="red"
  rules[6]: AtRule[279,329] name="container" name[280,289] block[309,329]
    prelude[0]: Whitespace[289,290] value=" "
    prelude[1]: Ident[290,294] value="name"
    prelude[2]: Whitespace[294,295] value=" "
    prelude[3]: SimpleBlock[295,308] value="("
      value[0]: Ident[296,301] value="WIDTH"
      value[1]: Whitespace[301,302] value=" "
      value[2]: Delim[302,303] value=">"
      value[3]: Whitespace[303,304] value=" "
      value[4]: Dimension[304,307] name="px" value=1 integer name[305,307] value[304,305]
    prelude[4]: Whitespace[308,309] value=" "
    rules: QualifiedRule[311,327] block[313,327]
      prelude[0]: Ident[311,312] value="a"
      prelude[1]: Whitespace[312,313] value=" "
      declarations: Declaration[315,326] name="color" name[315,320] value[322,325]
        value: Ident[322,325] value="red"
  rules[7]: AtRule[330,377] name="container" name[331,340] block[357,377]
    prelude[0]: Whitespace[340,341] value=" "
    prelude[1]: SimpleBlock[341,356] value="("
      value[0]: Ident[342,349] value="Unknown"
      value[1]: Whitespace[349,350] value=" "
      value[2]: Ident[350,355] value="Words"
    prelude[2]: Whitespace[356,357] value=" "
    rules: QualifiedRule[359,375] block[361,375]
      prelude[0]: Ident[359,360] value="a"
      prelude[1]: Whitespace[360,361] value=" "
      declarations: Declaration[363,374] name="color" name[363,368] value[370,373]
        value: Ident[370,373] value="red"
  rules[8]: AtRule[378,422] name="container" name[379,388] block[402,422]
    prelude[0]: Whitespace[388,389] value=" "
    prelude[1]: SimpleBlock[389,401] value="("
      value[0]: SimpleBlock[390,393] value="("
        value: Ident[391,392] value="a"
      value[1]: Whitespace[393,394] value=" "
      value[2]: Function[394,400] name="Foo" name[394,397]
        value: Ident[398,399] value="b"
    prelude[2]: Whitespace[401,402] value=" "
    rules: QualifiedRule[404,420] block[406,420]
      prelude[0]: Ident[404,405] value="a"
      prelude[1]: Whitespace[405,406] value=" "
      declarations: Declaration[408,419] name="color" name[408,413] value[415,418]
        value: Ident[415,418] value="red"
```

## prints {"mode":"beautify"}: code

```
@media (min-width: 1px) and (color) {
  a {
    color: red;
  }
}
@media (Unknown Words) {
  a {
    color: red;
  }
}
@media (not (hover)) {
  a {
    color: red;
  }
}
@media (1px < width <= 9px) {
  a {
    color: red;
  }
}
@supports (color RED) {
  a {
    color: red;
  }
}
@supports (color: red) {
  a {
    color: red;
  }
}
@container name (width > 1px) {
  a {
    color: red;
  }
}
@container (Unknown Words) {
  a {
    color: red;
  }
}
@container ((a) Foo(b)) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=1px) and (color){a{color:red}}@media (unknown words){a{color:red}}@media (not (hover)){a{color:red}}@media (1px<width<=9px){a{color:red}}@supports(color RED){a{color:red}}@supports(COLOR:RED){a{color:red}}@container name (width>1px){a{color:red}}@container(unknown words){a{color:red}}@container((a) Foo(b)){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media (MIN-WIDTH: 1px) and (COLOR) { a { color: red } }
@media (Unknown Words) { a { color: red } }
@media (NOT (HOVER)) { a { color: red } }
@media (1px < WIDTH <= 9px) { a { color: red } }
@supports (color RED) { a { color: red } }
@supports (COLOR: RED) { a { color: red } }
@container name (WIDTH > 1px) { a { color: red } }
@container (Unknown Words) { a { color: red } }
@container ((a) Foo(b)) { a { color: red } }

```
