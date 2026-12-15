## prints {"mode":"beautify"}: code

```
@media screen and (min-width: 30em) {
  a {
    color: red;
  }
}
@media (orientation: landscape) and (max-width: 60em) {
  b {
    color: blue;
  }
}
@media (color), (min-color: 2), (aspect-ratio: 16 / 9) {
  c {
    display: block;
  }
}
@custom-media --Narrow (min-width: calc(1px + 1em));
@media (400px<width<=1200px) and (height>500px) {
  d {
    color: red;
  }
}
@media screen and (min-width: 1px) {
  e {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen and (width>=30em){a{color:red}}@media (orientation:landscape) and (width<=60em){b{color:blue}}@media (color),(color>=2),(aspect-ratio:16 / 9){c{display:block}}@custom-media --Narrow (width>=calc(1px + 1em));@media (400px<width<=1200px) and (height>500px){d{color:red}}@media screen and (width>=1px){e{color:red}}
```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
@media screen and (min-width: 30em) {
    a {
        color: red;
    }
}
@media (orientation: landscape) and (max-width: 60em) {
    b {
        color: blue;
    }
}
@media (color),
    (min-color: 2),
    (aspect-ratio: 16 / 9) {
    c {
        display: block;
    }
}
@custom-media --Narrow (min-width: calc(1px + 1em));
@media (400px<width<=1200px) and (height>500px) {
    d {
        color: red;
    }
}
@media screen and (min-width: 1px) {
    e {
        color: red;
    }
}

```

## prints {"mode":"beautify","transforms":{"foldCase":false},"source":"input.css"}: code

```
@media screen and (min-width: 30em) {
  a {
    color: red;
  }
}
@media (orientation: landscape) and (max-width: 60em) {
  b {
    color: blue;
  }
}
@media (color), (min-color: 2), (aspect-ratio: 16 / 9) {
  c {
    display: block;
  }
}
@custom-media --Narrow (min-width: CALC(1PX + 1EM));
@media (400px<width<=1200px) and (height>500px) {
  d {
    color: RED;
  }
}
@media SCREEN and (MIN-WIDTH: 1PX) {
  e {
    color: RED;
  }
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
@media screen and (width>=30em){a{color:red}}@media (orientation:landscape) and (width<=60em){b{color:blue}}@media (color),(color>=2),(aspect-ratio:16 / 9){c{display:block}}@custom-media --Narrow (width>=calc(1px + 1em));@media (400px<width<=1200px) and (height>500px){d{color:red}}@media screen and (width>=1px){e{color:red}}
```

## prints {"mode":"copy"}: code

```
@media screen and (min-width:30em) { a { color:red; } }
@media ( orientation : landscape ) and (max-width:  60em ) { b { color:blue; } }
@media ( color ), (min-color:2), (aspect-ratio: 16 / 9) { c { display:block; } }
@custom-media --Narrow ( min-width : CALC(1PX + 1EM) );
@media (400px<width<=1200px) and (height>500px) { d { color: RED; } }
@media SCREEN and (MIN-WIDTH:1.00E+00PX) { e { color: RED; } }

```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
@media screen and (min-width: 30em) {
  a {
    color: red;
  }
}
@media (orientation: landscape) and (max-width: 60em) {
  b {
    color: blue;
  }
}
@media (color),
  (min-color: 2),
  (aspect-ratio: 16 / 9) {
  c {
    display: block;
  }
}
@custom-media --Narrow (min-width: calc(1px + 1em));
@media (400px<width<=1200px) and (height>500px) {
  d {
    color: red;
  }
}
@media screen and (min-width: 1px) {
  e {
    color: red;
  }
}

```

## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,28] colon[28,29] dimension[29,33|29,31|31,33]integer right-parenthesis[33,34] whitespace[34,35] left-curly-bracket[35,36] whitespace[36,37] ident[37,38] whitespace[38,39] left-curly-bracket[39,40] whitespace[40,41] ident[41,46] colon[46,47] ident[47,50] semicolon[50,51] whitespace[51,52] right-curly-bracket[52,53] whitespace[53,54] right-curly-bracket[54,55] whitespace[55,56] at-keyword[56,62|57,62] whitespace[62,63] left-parenthesis[63,64] whitespace[64,65] ident[65,76] whitespace[76,77] colon[77,78] whitespace[78,79] ident[79,88] whitespace[88,89] right-parenthesis[89,90] whitespace[90,91] ident[91,94] whitespace[94,95] left-parenthesis[95,96] ident[96,105] colon[105,106] whitespace[106,108] dimension[108,112|108,110|110,112]integer whitespace[112,113] right-parenthesis[113,114] whitespace[114,115] left-curly-bracket[115,116] whitespace[116,117] ident[117,118] whitespace[118,119] left-curly-bracket[119,120] whitespace[120,121] ident[121,126] colon[126,127] ident[127,131] semicolon[131,132] whitespace[132,133] right-curly-bracket[133,134] whitespace[134,135] right-curly-bracket[135,136] whitespace[136,137] at-keyword[137,143|138,143] whitespace[143,144] left-parenthesis[144,145] whitespace[145,146] ident[146,151] whitespace[151,152] right-parenthesis[152,153] comma[153,154] whitespace[154,155] left-parenthesis[155,156] ident[156,165] colon[165,166] number[166,167]integer right-parenthesis[167,168] comma[168,169] whitespace[169,170] left-parenthesis[170,171] ident[171,183] colon[183,184] whitespace[184,185] number[185,187]integer whitespace[187,188] delim[188,189] whitespace[189,190] number[190,191]integer right-parenthesis[191,192] whitespace[192,193] left-curly-bracket[193,194] whitespace[194,195] ident[195,196] whitespace[196,197] left-curly-bracket[197,198] whitespace[198,199] ident[199,206] colon[206,207] ident[207,212] semicolon[212,213] whitespace[213,214] right-curly-bracket[214,215] whitespace[215,216] right-curly-bracket[216,217] whitespace[217,218] at-keyword[218,231|219,231] whitespace[231,232] ident[232,240] whitespace[240,241] left-parenthesis[241,242] whitespace[242,243] ident[243,252] whitespace[252,253] colon[253,254] whitespace[254,255] function[255,260|255,259] dimension[260,263|260,261|261,263]integer whitespace[263,264] delim[264,265] whitespace[265,266] dimension[266,269|266,267|267,269]integer right-parenthesis[269,270] whitespace[270,271] right-parenthesis[271,272] semicolon[272,273] whitespace[273,274] at-keyword[274,280|275,280] whitespace[280,281] left-parenthesis[281,282] dimension[282,287|282,285|285,287]integer delim[287,288] ident[288,293] delim[293,294] delim[294,295] dimension[295,301|295,299|299,301]integer right-parenthesis[301,302] whitespace[302,303] ident[303,306] whitespace[306,307] left-parenthesis[307,308] ident[308,314] delim[314,315] dimension[315,320|315,318|318,320]integer right-parenthesis[320,321] whitespace[321,322] left-curly-bracket[322,323] whitespace[323,324] ident[324,325] whitespace[325,326] left-curly-bracket[326,327] whitespace[327,328] ident[328,333] colon[333,334] whitespace[334,335] ident[335,338] semicolon[338,339] whitespace[339,340] right-curly-bracket[340,341] whitespace[341,342] right-curly-bracket[342,343] whitespace[343,344] at-keyword[344,350|345,350] whitespace[350,351] ident[351,357] whitespace[357,358] ident[358,361] whitespace[361,362] left-parenthesis[362,363] ident[363,372] colon[372,373] dimension[373,383|373,381|381,383]number right-parenthesis[383,384] whitespace[384,385] left-curly-bracket[385,386] whitespace[386,387] ident[387,388] whitespace[388,389] left-curly-bracket[389,390] whitespace[390,391] ident[391,396] colon[396,397] whitespace[397,398] ident[398,401] semicolon[401,402] whitespace[402,403] right-curly-bracket[403,404] whitespace[404,405] right-curly-bracket[405,406] whitespace[406,407] end=407
```

## parses: tree

```
Stylesheet[0,407]
  rules[0]: AtRule[0,55] name="media" name[1,6] block[35,55]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,34] value="("
      value[0]: Ident[19,28] value="min-width"
      value[1]: Colon[28,29] value=":"
      value[2]: Dimension[29,33] name="em" value=30 integer name[31,33] value[29,31]
    prelude[6]: Whitespace[34,35] value=" "
    rules: QualifiedRule[37,53] block[39,53]
      prelude[0]: Ident[37,38] value="a"
      prelude[1]: Whitespace[38,39] value=" "
      declarations: Declaration[41,50] name="color" name[41,46] value[47,50]
        value: Ident[47,50] value="red"
  rules[1]: AtRule[56,136] name="media" name[57,62] block[115,136]
    prelude[0]: Whitespace[62,63] value=" "
    prelude[1]: SimpleBlock[63,90] value="("
      value[0]: Whitespace[64,65] value=" "
      value[1]: Ident[65,76] value="orientation"
      value[2]: Whitespace[76,77] value=" "
      value[3]: Colon[77,78] value=":"
      value[4]: Whitespace[78,79] value=" "
      value[5]: Ident[79,88] value="landscape"
      value[6]: Whitespace[88,89] value=" "
    prelude[2]: Whitespace[90,91] value=" "
    prelude[3]: Ident[91,94] value="and"
    prelude[4]: Whitespace[94,95] value=" "
    prelude[5]: SimpleBlock[95,114] value="("
      value[0]: Ident[96,105] value="max-width"
      value[1]: Colon[105,106] value=":"
      value[2]: Whitespace[106,108] value="  "
      value[3]: Dimension[108,112] name="em" value=60 integer name[110,112] value[108,110]
      value[4]: Whitespace[112,113] value=" "
    prelude[6]: Whitespace[114,115] value=" "
    rules: QualifiedRule[117,134] block[119,134]
      prelude[0]: Ident[117,118] value="b"
      prelude[1]: Whitespace[118,119] value=" "
      declarations: Declaration[121,131] name="color" name[121,126] value[127,131]
        value: Ident[127,131] value="blue"
  rules[2]: AtRule[137,217] name="media" name[138,143] block[193,217]
    prelude[0]: Whitespace[143,144] value=" "
    prelude[1]: SimpleBlock[144,153] value="("
      value[0]: Whitespace[145,146] value=" "
      value[1]: Ident[146,151] value="color"
      value[2]: Whitespace[151,152] value=" "
    prelude[2]: Comma[153,154] value=","
    prelude[3]: Whitespace[154,155] value=" "
    prelude[4]: SimpleBlock[155,168] value="("
      value[0]: Ident[156,165] value="min-color"
      value[1]: Colon[165,166] value=":"
      value[2]: Number[166,167] value=2 integer value[166,167]
    prelude[5]: Comma[168,169] value=","
    prelude[6]: Whitespace[169,170] value=" "
    prelude[7]: SimpleBlock[170,192] value="("
      value[0]: Ident[171,183] value="aspect-ratio"
      value[1]: Colon[183,184] value=":"
      value[2]: Whitespace[184,185] value=" "
      value[3]: Number[185,187] value=16 integer value[185,187]
      value[4]: Whitespace[187,188] value=" "
      value[5]: Delim[188,189] value="/"
      value[6]: Whitespace[189,190] value=" "
      value[7]: Number[190,191] value=9 integer value[190,191]
    prelude[8]: Whitespace[192,193] value=" "
    rules: QualifiedRule[195,215] block[197,215]
      prelude[0]: Ident[195,196] value="c"
      prelude[1]: Whitespace[196,197] value=" "
      declarations: Declaration[199,212] name="display" name[199,206] value[207,212]
        value: Ident[207,212] value="block"
  rules[3]: AtRule[218,272] name="custom-media" name[219,231]
    prelude[0]: Whitespace[231,232] value=" "
    prelude[1]: Ident[232,240] value="--Narrow"
    prelude[2]: Whitespace[240,241] value=" "
    prelude[3]: SimpleBlock[241,272] value="("
      value[0]: Whitespace[242,243] value=" "
      value[1]: Ident[243,252] value="min-width"
      value[2]: Whitespace[252,253] value=" "
      value[3]: Colon[253,254] value=":"
      value[4]: Whitespace[254,255] value=" "
      value[5]: Function[255,270] name="CALC" name[255,259]
        value[0]: Dimension[260,263] name="PX" value=1 integer name[261,263] value[260,261]
        value[1]: Whitespace[263,264] value=" "
        value[2]: Delim[264,265] value="+"
        value[3]: Whitespace[265,266] value=" "
        value[4]: Dimension[266,269] name="EM" value=1 integer name[267,269] value[266,267]
      value[6]: Whitespace[270,271] value=" "
  rules[4]: AtRule[274,343] name="media" name[275,280] block[322,343]
    prelude[0]: Whitespace[280,281] value=" "
    prelude[1]: SimpleBlock[281,302] value="("
      value[0]: Dimension[282,287] name="px" value=400 integer name[285,287] value[282,285]
      value[1]: Delim[287,288] value="<"
      value[2]: Ident[288,293] value="width"
      value[3]: Delim[293,294] value="<"
      value[4]: Delim[294,295] value="="
      value[5]: Dimension[295,301] name="px" value=1200 integer name[299,301] value[295,299]
    prelude[2]: Whitespace[302,303] value=" "
    prelude[3]: Ident[303,306] value="and"
    prelude[4]: Whitespace[306,307] value=" "
    prelude[5]: SimpleBlock[307,321] value="("
      value[0]: Ident[308,314] value="height"
      value[1]: Delim[314,315] value=">"
      value[2]: Dimension[315,320] name="px" value=500 integer name[318,320] value[315,318]
    prelude[6]: Whitespace[321,322] value=" "
    rules: QualifiedRule[324,341] block[326,341]
      prelude[0]: Ident[324,325] value="d"
      prelude[1]: Whitespace[325,326] value=" "
      declarations: Declaration[328,338] name="color" name[328,333] value[335,338]
        value: Ident[335,338] value="RED"
  rules[5]: AtRule[344,406] name="media" name[345,350] block[385,406]
    prelude[0]: Whitespace[350,351] value=" "
    prelude[1]: Ident[351,357] value="SCREEN"
    prelude[2]: Whitespace[357,358] value=" "
    prelude[3]: Ident[358,361] value="and"
    prelude[4]: Whitespace[361,362] value=" "
    prelude[5]: SimpleBlock[362,384] value="("
      value[0]: Ident[363,372] value="MIN-WIDTH"
      value[1]: Colon[372,373] value=":"
      value[2]: Dimension[373,383] name="PX" value=1 name[381,383] value[373,381]
    prelude[6]: Whitespace[384,385] value=" "
    rules: QualifiedRule[387,404] block[389,404]
      prelude[0]: Ident[387,388] value="e"
      prelude[1]: Whitespace[388,389] value=" "
      declarations: Declaration[391,401] name="color" name[391,396] value[398,401]
        value: Ident[398,401] value="RED"
```
