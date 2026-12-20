## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] function[11,21|11,20] string[21,32|22,31] comma[32,33] whitespace[33,34] left-curly-bracket[34,35] whitespace[35,36] string[36,46|37,45] colon[46,47] whitespace[47,48] number[48,51]integer whitespace[51,52] right-curly-bracket[52,53] right-parenthesis[53,54] right-parenthesis[54,55] whitespace[55,56] left-curly-bracket[56,57] whitespace[57,60] left-square-bracket[60,61] ident[61,67] right-square-bracket[67,68] whitespace[68,69] left-curly-bracket[69,70] whitespace[70,75] ident[75,85] colon[85,86] whitespace[86,87] ident[87,98] semicolon[98,99] whitespace[99,102] right-curly-bracket[102,103] whitespace[103,104] right-curly-bracket[104,105] whitespace[105,107] at-keyword[107,116|108,116] whitespace[116,117] left-parenthesis[117,118] left-curly-bracket[118,119] string[119,128|120,127] colon[128,129] whitespace[129,130] number[130,131]integer right-curly-bracket[131,132] right-parenthesis[132,133] whitespace[133,134] left-curly-bracket[134,135] whitespace[135,138] delim[138,139] whitespace[139,140] left-curly-bracket[140,141] whitespace[141,142] ident[142,152] colon[152,153] whitespace[153,154] ident[154,157] semicolon[157,158] whitespace[158,159] right-curly-bracket[159,160] whitespace[160,161] right-curly-bracket[161,162] whitespace[162,164] at-keyword[164,173|165,173] whitespace[173,174] left-parenthesis[174,175] left-parenthesis[175,176] string[176,185|177,184] colon[185,186] whitespace[186,187] number[187,188]integer right-parenthesis[188,189] right-parenthesis[189,190] whitespace[190,191] left-curly-bracket[191,192] whitespace[192,195] delim[195,196] whitespace[196,197] left-curly-bracket[197,198] whitespace[198,199] ident[199,209] colon[209,210] whitespace[210,211] ident[211,214] semicolon[214,215] whitespace[215,216] right-curly-bracket[216,217] whitespace[217,218] right-curly-bracket[218,219] whitespace[219,221] at-keyword[221,230|222,230] whitespace[230,231] left-parenthesis[231,232] function[232,237|232,236] string[237,246|238,245] colon[246,247] whitespace[247,248] number[248,249]integer right-parenthesis[249,250] right-parenthesis[250,251] whitespace[251,252] left-curly-bracket[252,253] whitespace[253,256] delim[256,257] whitespace[257,258] left-curly-bracket[258,259] whitespace[259,260] ident[260,270] colon[270,271] whitespace[271,272] ident[272,275] semicolon[275,276] whitespace[276,277] right-curly-bracket[277,278] whitespace[278,279] right-curly-bracket[279,280] whitespace[280,282] at-keyword[282,291|283,291] whitespace[291,292] left-parenthesis[292,293] ident[293,298] right-parenthesis[298,299] whitespace[299,300] left-curly-bracket[300,301] whitespace[301,304] delim[304,305] whitespace[305,306] left-curly-bracket[306,307] whitespace[307,308] ident[308,318] colon[318,319] whitespace[319,320] ident[320,323] semicolon[323,324] whitespace[324,325] right-curly-bracket[325,326] whitespace[326,327] right-curly-bracket[327,328] whitespace[328,330] at-keyword[330,339|331,339] whitespace[339,340] left-parenthesis[340,341] left-square-bracket[341,342] right-square-bracket[342,343] right-parenthesis[343,344] whitespace[344,345] left-curly-bracket[345,346] whitespace[346,349] delim[349,350] whitespace[350,351] left-curly-bracket[351,352] whitespace[352,353] ident[353,363] colon[363,364] whitespace[364,365] ident[365,368] semicolon[368,369] whitespace[369,370] right-curly-bracket[370,371] whitespace[371,372] right-curly-bracket[372,373] whitespace[373,375] at-keyword[375,384|376,384] whitespace[384,385] left-parenthesis[385,386] left-square-bracket[386,387] ident[387,392] colon[392,393] whitespace[393,394] ident[394,397] right-square-bracket[397,398] right-parenthesis[398,399] whitespace[399,400] left-curly-bracket[400,401] whitespace[401,404] delim[404,405] whitespace[405,406] left-curly-bracket[406,407] whitespace[407,408] ident[408,418] colon[418,419] whitespace[419,420] ident[420,423] semicolon[423,424] whitespace[424,425] right-curly-bracket[425,426] whitespace[426,427] right-curly-bracket[427,428] whitespace[428,430] at-keyword[430,439|431,439] whitespace[439,440] left-parenthesis[440,441] left-square-bracket[441,442] left-square-bracket[442,443] left-square-bracket[443,444] left-square-bracket[444,445] left-square-bracket[445,446] left-curly-bracket[446,447] whitespace[447,448] function[448,455|448,454] ident[455,460] colon[460,461] whitespace[461,462] left-curly-bracket[462,463] whitespace[463,464] ident[464,467] whitespace[467,468] right-curly-bracket[468,469] right-parenthesis[469,470] whitespace[470,471] right-curly-bracket[471,472] right-square-bracket[472,473] right-square-bracket[473,474] right-square-bracket[474,475] right-square-bracket[475,476] right-square-bracket[476,477] right-parenthesis[477,478] whitespace[478,479] left-curly-bracket[479,480] whitespace[480,483] delim[483,484] whitespace[484,485] left-curly-bracket[485,486] whitespace[486,487] ident[487,497] colon[497,498] whitespace[498,499] ident[499,502] semicolon[502,503] whitespace[503,504] right-curly-bracket[504,505] whitespace[505,506] right-curly-bracket[506,507] whitespace[507,508] end=508
```

## parses: tree

```
Stylesheet[0,508]
  rules[0]: AtRule[0,105] name="supports" name[1,9] block[56,105]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,55] value="("
      value: Function[11,54] name="--element" name[11,20]
        value[0]: String[21,32] value=".minwidth" value[22,31]
        value[1]: Comma[32,33] value=","
        value[2]: Whitespace[33,34] value=" "
        value[3]: SimpleBlock[34,53] value="{"
          value[0]: Whitespace[35,36] value=" "
          value[1]: String[36,46] value="minWidth" value[37,45]
          value[2]: Colon[46,47] value=":"
          value[3]: Whitespace[47,48] value=" "
          value[4]: Number[48,51] value=300 integer value[48,51]
          value[5]: Whitespace[51,52] value=" "
    prelude[2]: Whitespace[55,56] value=" "
    rules: QualifiedRule[60,103] block[69,103]
      prelude[0]: SimpleBlock[60,68] value="["
        value: Ident[61,67] value="--self"
      prelude[1]: Whitespace[68,69] value=" "
      declarations: Declaration[75,98] name="background" name[75,85] value[87,98]
        value: Ident[87,98] value="greenyellow"
  rules[1]: AtRule[107,162] name="supports" name[108,116] block[134,162]
    prelude[0]: Whitespace[116,117] value=" "
    prelude[1]: SimpleBlock[117,133] value="("
      value: SimpleBlock[118,132] value="{"
        value[0]: String[119,128] value="example" value[120,127]
        value[1]: Colon[128,129] value=":"
        value[2]: Whitespace[129,130] value=" "
        value[3]: Number[130,131] value=1 integer value[130,131]
    prelude[2]: Whitespace[133,134] value=" "
    rules: QualifiedRule[138,160] block[140,160]
      prelude[0]: Delim[138,139] value="*"
      prelude[1]: Whitespace[139,140] value=" "
      declarations: Declaration[142,157] name="background" name[142,152] value[154,157]
        value: Ident[154,157] value="red"
  rules[2]: AtRule[164,219] name="supports" name[165,173] block[191,219]
    prelude[0]: Whitespace[173,174] value=" "
    prelude[1]: SimpleBlock[174,190] value="("
      value: SimpleBlock[175,189] value="("
        value[0]: String[176,185] value="example" value[177,184]
        value[1]: Colon[185,186] value=":"
        value[2]: Whitespace[186,187] value=" "
        value[3]: Number[187,188] value=1 integer value[187,188]
    prelude[2]: Whitespace[190,191] value=" "
    rules: QualifiedRule[195,217] block[197,217]
      prelude[0]: Delim[195,196] value="*"
      prelude[1]: Whitespace[196,197] value=" "
      declarations: Declaration[199,214] name="background" name[199,209] value[211,214]
        value: Ident[211,214] value="red"
  rules[3]: AtRule[221,280] name="supports" name[222,230] block[252,280]
    prelude[0]: Whitespace[230,231] value=" "
    prelude[1]: SimpleBlock[231,251] value="("
      value: Function[232,250] name="func" name[232,236]
        value[0]: String[237,246] value="example" value[238,245]
        value[1]: Colon[246,247] value=":"
        value[2]: Whitespace[247,248] value=" "
        value[3]: Number[248,249] value=1 integer value[248,249]
    prelude[2]: Whitespace[251,252] value=" "
    rules: QualifiedRule[256,278] block[258,278]
      prelude[0]: Delim[256,257] value="*"
      prelude[1]: Whitespace[257,258] value=" "
      declarations: Declaration[260,275] name="background" name[260,270] value[272,275]
        value: Ident[272,275] value="red"
  rules[4]: AtRule[282,328] name="supports" name[283,291] block[300,328]
    prelude[0]: Whitespace[291,292] value=" "
    prelude[1]: SimpleBlock[292,299] value="("
      value: Ident[293,298] value="--var"
    prelude[2]: Whitespace[299,300] value=" "
    rules: QualifiedRule[304,326] block[306,326]
      prelude[0]: Delim[304,305] value="*"
      prelude[1]: Whitespace[305,306] value=" "
      declarations: Declaration[308,323] name="background" name[308,318] value[320,323]
        value: Ident[320,323] value="red"
  rules[5]: AtRule[330,373] name="supports" name[331,339] block[345,373]
    prelude[0]: Whitespace[339,340] value=" "
    prelude[1]: SimpleBlock[340,344] value="("
      value: SimpleBlock[341,343] value="["
    prelude[2]: Whitespace[344,345] value=" "
    rules: QualifiedRule[349,371] block[351,371]
      prelude[0]: Delim[349,350] value="*"
      prelude[1]: Whitespace[350,351] value=" "
      declarations: Declaration[353,368] name="background" name[353,363] value[365,368]
        value: Ident[365,368] value="red"
  rules[6]: AtRule[375,428] name="supports" name[376,384] block[400,428]
    prelude[0]: Whitespace[384,385] value=" "
    prelude[1]: SimpleBlock[385,399] value="("
      value: SimpleBlock[386,398] value="["
        value[0]: Ident[387,392] value="color"
        value[1]: Colon[392,393] value=":"
        value[2]: Whitespace[393,394] value=" "
        value[3]: Ident[394,397] value="red"
    prelude[2]: Whitespace[399,400] value=" "
    rules: QualifiedRule[404,426] block[406,426]
      prelude[0]: Delim[404,405] value="*"
      prelude[1]: Whitespace[405,406] value=" "
      declarations: Declaration[408,423] name="background" name[408,418] value[420,423]
        value: Ident[420,423] value="red"
  rules[7]: AtRule[430,507] name="supports" name[431,439] block[479,507]
    prelude[0]: Whitespace[439,440] value=" "
    prelude[1]: SimpleBlock[440,478] value="("
      value: SimpleBlock[441,477] value="["
        value: SimpleBlock[442,476] value="["
          value: SimpleBlock[443,475] value="["
            value: SimpleBlock[444,474] value="["
              value: SimpleBlock[445,473] value="["
                value: SimpleBlock[446,472] value="{"
                  value[0]: Whitespace[447,448] value=" "
                  value[1]: Function[448,470] name="--func" name[448,454]
                    value[0]: Ident[455,460] value="color"
                    value[1]: Colon[460,461] value=":"
                    value[2]: Whitespace[461,462] value=" "
                    value[3]: SimpleBlock[462,469] value="{"
                      value[0]: Whitespace[463,464] value=" "
                      value[1]: Ident[464,467] value="red"
                      value[2]: Whitespace[467,468] value=" "
                  value[2]: Whitespace[470,471] value=" "
    prelude[2]: Whitespace[478,479] value=" "
    rules: QualifiedRule[483,505] block[485,505]
      prelude[0]: Delim[483,484] value="*"
      prelude[1]: Whitespace[484,485] value=" "
      declarations: Declaration[487,502] name="background" name[487,497] value[499,502]
        value: Ident[499,502] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports (--element(".minwidth", { "minWidth": 300 })) {
  [--self] {
    background: greenyellow;
  }
}

@supports ({"example": 1}) {
  * {
    background: red;
  }
}

@supports (("example": 1)) {
  * {
    background: red;
  }
}

@supports (func("example": 1)) {
  * {
    background: red;
  }
}

@supports (--var) {
  * {
    background: red;
  }
}

@supports ([]) {
  * {
    background: red;
  }
}

@supports ([color: red]) {
  * {
    background: red;
  }
}

@supports ([[[[[{ --func(color: { red }) }]]]]]) {
  * {
    background: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(--element(".minwidth",{"minWidth": 300})){[--self]{background:#adff2f}}@supports({"example": 1}){*{background:red}}@supports("example":1){*{background:red}}@supports(func("example": 1)){*{background:red}}@supports(--var){*{background:red}}@supports([]){*{background:red}}@supports([color: red]){*{background:red}}@supports([[[[[{--func(color:{red})}]]]]]){*{background:red}}
```

## prints {"mode":"copy"}: code

```
@supports (--element(".minwidth", { "minWidth": 300 })) {
  [--self] {
    background: greenyellow;
  }
}

@supports ({"example": 1}) {
  * { background: red; }
}

@supports (("example": 1)) {
  * { background: red; }
}

@supports (func("example": 1)) {
  * { background: red; }
}

@supports (--var) {
  * { background: red; }
}

@supports ([]) {
  * { background: red; }
}

@supports ([color: red]) {
  * { background: red; }
}

@supports ([[[[[{ --func(color: { red }) }]]]]]) {
  * { background: red; }
}

```
