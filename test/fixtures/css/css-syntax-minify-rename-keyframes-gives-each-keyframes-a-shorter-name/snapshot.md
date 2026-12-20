## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] ident[20,24] whitespace[24,25] left-curly-bracket[25,26] whitespace[26,27] ident[27,34] colon[34,35] whitespace[35,36] number[36,37]integer whitespace[37,38] right-curly-bracket[38,39] whitespace[39,40] ident[40,42] whitespace[42,43] left-curly-bracket[43,44] whitespace[44,45] ident[45,52] colon[52,53] whitespace[53,54] number[54,55]integer whitespace[55,56] right-curly-bracket[56,57] whitespace[57,58] right-curly-bracket[58,59] whitespace[59,60] at-keyword[60,78|61,78] whitespace[78,79] ident[79,85] whitespace[85,86] left-curly-bracket[86,87] whitespace[87,88] ident[88,92] whitespace[92,93] left-curly-bracket[93,94] whitespace[94,95] ident[95,102] colon[102,103] whitespace[103,104] number[104,105]integer whitespace[105,106] right-curly-bracket[106,107] whitespace[107,108] ident[108,110] whitespace[110,111] left-curly-bracket[111,112] whitespace[112,113] ident[113,120] colon[120,121] whitespace[121,122] number[122,123]integer whitespace[123,124] right-curly-bracket[124,125] whitespace[125,126] right-curly-bracket[126,127] whitespace[127,128] at-keyword[128,138|129,138] whitespace[138,139] ident[139,140] whitespace[140,141] left-curly-bracket[141,142] whitespace[142,143] ident[143,147] whitespace[147,148] left-curly-bracket[148,149] whitespace[149,150] ident[150,153] colon[153,154] whitespace[154,155] number[155,156]integer whitespace[156,157] right-curly-bracket[157,158] whitespace[158,159] right-curly-bracket[159,160] whitespace[160,161] at-keyword[161,171|162,171] whitespace[171,172] ident[172,186] whitespace[186,187] left-curly-bracket[187,188] whitespace[188,189] ident[189,193] whitespace[193,194] left-curly-bracket[194,195] whitespace[195,196] ident[196,199] colon[199,200] whitespace[200,201] number[201,202]integer whitespace[202,203] right-curly-bracket[203,204] whitespace[204,205] right-curly-bracket[205,206] whitespace[206,207] at-keyword[207,217|208,217] whitespace[217,218] ident[218,232] whitespace[232,233] left-curly-bracket[233,234] whitespace[234,235] ident[235,239] whitespace[239,240] left-curly-bracket[240,241] whitespace[241,242] ident[242,245] colon[245,246] whitespace[246,247] number[247,248]integer whitespace[248,249] right-curly-bracket[249,250] whitespace[250,251] right-curly-bracket[251,252] whitespace[252,253] at-keyword[253,263|254,263] whitespace[263,264] string[264,272|265,271] whitespace[272,273] left-curly-bracket[273,274] whitespace[274,275] ident[275,279] whitespace[279,280] left-curly-bracket[280,281] whitespace[281,282] ident[282,285] colon[285,286] whitespace[286,287] number[287,288]integer whitespace[288,289] right-curly-bracket[289,290] whitespace[290,291] right-curly-bracket[291,292] whitespace[292,293] delim[293,294] ident[294,297] whitespace[297,298] left-curly-bracket[298,299] whitespace[299,300] ident[300,309] colon[309,310] whitespace[310,311] ident[311,317] whitespace[317,318] dimension[318,320|318,319|319,320]integer whitespace[320,321] ident[321,328] semicolon[328,329] whitespace[329,330] ident[330,352] colon[352,353] whitespace[353,354] ident[354,360] whitespace[360,361] right-curly-bracket[361,362] whitespace[362,363] delim[363,364] ident[364,367] whitespace[367,368] left-curly-bracket[368,369] whitespace[369,370] ident[370,384] colon[384,385] whitespace[385,386] ident[386,393] comma[393,394] whitespace[394,395] ident[395,401] whitespace[401,402] right-curly-bracket[402,403] whitespace[403,404] delim[404,405] ident[405,410] whitespace[410,411] left-curly-bracket[411,412] whitespace[412,413] ident[413,422] colon[422,423] whitespace[423,424] function[424,428|424,427] ident[428,436] comma[436,437] whitespace[437,438] ident[438,452] right-parenthesis[452,453] whitespace[453,454] dimension[454,456|454,455|455,456]integer whitespace[456,457] right-curly-bracket[457,458] whitespace[458,459] colon[459,460] ident[460,464] whitespace[464,465] left-curly-bracket[465,466] whitespace[466,467] ident[467,475] colon[475,476] whitespace[476,477] ident[477,491] whitespace[491,492] right-curly-bracket[492,493] whitespace[493,494] end=494
```

## parses: tree

```
Stylesheet[0,494]
  rules[0]: AtRule[0,59] name="keyframes" name[1,10] block[18,59]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,17] value="fadeIn"
    prelude[2]: Whitespace[17,18] value=" "
    rules[0]: QualifiedRule[20,39] block[25,39]
      prelude[0]: Ident[20,24] value="from"
      prelude[1]: Whitespace[24,25] value=" "
      declarations: Declaration[27,38] name="opacity" name[27,34] value[36,37]
        value: Number[36,37] value=0 integer value[36,37]
    rules[1]: QualifiedRule[40,57] block[43,57]
      prelude[0]: Ident[40,42] value="to"
      prelude[1]: Whitespace[42,43] value=" "
      declarations: Declaration[45,56] name="opacity" name[45,52] value[54,55]
        value: Number[54,55] value=1 integer value[54,55]
  rules[1]: AtRule[60,127] name="-webkit-keyframes" name[61,78] block[86,127]
    prelude[0]: Whitespace[78,79] value=" "
    prelude[1]: Ident[79,85] value="fadeIn"
    prelude[2]: Whitespace[85,86] value=" "
    rules[0]: QualifiedRule[88,107] block[93,107]
      prelude[0]: Ident[88,92] value="from"
      prelude[1]: Whitespace[92,93] value=" "
      declarations: Declaration[95,106] name="opacity" name[95,102] value[104,105]
        value: Number[104,105] value=0 integer value[104,105]
    rules[1]: QualifiedRule[108,125] block[111,125]
      prelude[0]: Ident[108,110] value="to"
      prelude[1]: Whitespace[110,111] value=" "
      declarations: Declaration[113,124] name="opacity" name[113,120] value[122,123]
        value: Number[122,123] value=1 integer value[122,123]
  rules[2]: AtRule[128,160] name="keyframes" name[129,138] block[141,160]
    prelude[0]: Whitespace[138,139] value=" "
    prelude[1]: Ident[139,140] value="a"
    prelude[2]: Whitespace[140,141] value=" "
    rules: QualifiedRule[143,158] block[148,158]
      prelude[0]: Ident[143,147] value="from"
      prelude[1]: Whitespace[147,148] value=" "
      declarations: Declaration[150,157] name="top" name[150,153] value[155,156]
        value: Number[155,156] value=0 integer value[155,156]
  rules[3]: AtRule[161,206] name="keyframes" name[162,171] block[187,206]
    prelude[0]: Whitespace[171,172] value=" "
    prelude[1]: Ident[172,186] value="keptByProperty"
    prelude[2]: Whitespace[186,187] value=" "
    rules: QualifiedRule[189,204] block[194,204]
      prelude[0]: Ident[189,193] value="from"
      prelude[1]: Whitespace[193,194] value=" "
      declarations: Declaration[196,203] name="top" name[196,199] value[201,202]
        value: Number[201,202] value=0 integer value[201,202]
  rules[4]: AtRule[207,252] name="keyframes" name[208,217] block[233,252]
    prelude[0]: Whitespace[217,218] value=" "
    prelude[1]: Ident[218,232] value="keptByFallback"
    prelude[2]: Whitespace[232,233] value=" "
    rules: QualifiedRule[235,250] block[240,250]
      prelude[0]: Ident[235,239] value="from"
      prelude[1]: Whitespace[239,240] value=" "
      declarations: Declaration[242,249] name="top" name[242,245] value[247,248]
        value: Number[247,248] value=0 integer value[247,248]
  rules[5]: AtRule[253,292] name="keyframes" name[254,263] block[273,292]
    prelude[0]: Whitespace[263,264] value=" "
    prelude[1]: String[264,272] value="quoted" value[265,271]
    prelude[2]: Whitespace[272,273] value=" "
    rules: QualifiedRule[275,290] block[280,290]
      prelude[0]: Ident[275,279] value="from"
      prelude[1]: Whitespace[279,280] value=" "
      declarations: Declaration[282,289] name="top" name[282,285] value[287,288]
        value: Number[287,288] value=0 integer value[287,288]
  rules[6]: QualifiedRule[293,362] block[298,362]
    prelude[0]: Delim[293,294] value="."
    prelude[1]: Ident[294,297] value="one"
    prelude[2]: Whitespace[297,298] value=" "
    declarations[0]: Declaration[300,328] name="animation" name[300,309] value[311,328]
      value[0]: Ident[311,317] value="fadeIn"
      value[1]: Whitespace[317,318] value=" "
      value[2]: Dimension[318,320] name="s" value=1 integer name[319,320] value[318,319]
      value[3]: Whitespace[320,321] value=" "
      value[4]: Ident[321,328] value="ease-in"
    declarations[1]: Declaration[330,361] name="-webkit-animation-name" name[330,352] value[354,360]
      value: Ident[354,360] value="fadeIn"
  rules[7]: QualifiedRule[363,403] block[368,403]
    prelude[0]: Delim[363,364] value="."
    prelude[1]: Ident[364,367] value="two"
    prelude[2]: Whitespace[367,368] value=" "
    declarations: Declaration[370,402] name="animation-name" name[370,384] value[386,401]
      value[0]: Ident[386,393] value="missing"
      value[1]: Comma[393,394] value=","
      value[2]: Whitespace[394,395] value=" "
      value[3]: Ident[395,401] value="fadeIn"
  rules[8]: QualifiedRule[404,458] block[411,458]
    prelude[0]: Delim[404,405] value="."
    prelude[1]: Ident[405,410] value="three"
    prelude[2]: Whitespace[410,411] value=" "
    declarations: Declaration[413,457] name="animation" name[413,422] value[424,456]
      value[0]: Function[424,453] name="var" name[424,427]
        value[0]: Ident[428,436] value="--motion"
        value[1]: Comma[436,437] value=","
        value[2]: Whitespace[437,438] value=" "
        value[3]: Ident[438,452] value="keptByFallback"
      value[1]: Whitespace[453,454] value=" "
      value[2]: Dimension[454,456] name="s" value=1 integer name[455,456] value[454,455]
  rules[9]: QualifiedRule[459,493] block[465,493]
    prelude[0]: Colon[459,460] value=":"
    prelude[1]: Ident[460,464] value="root"
    prelude[2]: Whitespace[464,465] value=" "
    declarations: Declaration[467,492] name="--motion" name[467,475] value[477,491]
      value: Ident[477,491] value="keptByProperty"
```

## prints {"mode":"beautify"}: code

```
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
@-webkit-keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
@keyframes a {
  from {
    top: 0;
  }
}
@keyframes keptByProperty {
  from {
    top: 0;
  }
}
@keyframes keptByFallback {
  from {
    top: 0;
  }
}
@keyframes "quoted" {
  from {
    top: 0;
  }
}
.one {
  animation: fadeIn 1s ease-in;
  -webkit-animation-name: fadeIn;
}
.two {
  animation-name: missing, fadeIn;
}
.three {
  animation: var(--motion, keptByFallback) 1s;
}
:root {
  --motion: keptByProperty;
}

```

## prints {"mode":"minify"}: code

```
@keyframes fadeIn{0%{opacity:0}to{opacity:1}}@-webkit-keyframes fadeIn{0%{opacity:0}to{opacity:1}}@keyframes a{0%{top:0}}@keyframes keptByProperty{0%{top:0}}@keyframes keptByFallback{0%{top:0}}@keyframes "quoted"{0%{top:0}}.one{animation:fadeIn 1s ease-in;-webkit-animation-name:fadeIn}.two{animation-name:missing,fadeIn}.three{animation:var(--motion,keptByFallback)1s}:root{--motion:keptByProperty}
```

## prints {"mode":"minify","transforms":{"renameKeyframes":true}}: code

```
@keyframes b{0%{opacity:0}to{opacity:1}}@-webkit-keyframes b{0%{opacity:0}to{opacity:1}}@keyframes a{0%{top:0}}@keyframes keptByProperty{0%{top:0}}@keyframes keptByFallback{0%{top:0}}@keyframes "quoted"{0%{top:0}}.one{animation:b 1s ease-in;-webkit-animation-name:b}.two{animation-name:missing,b}.three{animation:var(--motion,keptByFallback)1s}:root{--motion:keptByProperty}
```

## prints {"mode":"copy"}: code

```
@keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
@-webkit-keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
@keyframes a { from { top: 0 } }
@keyframes keptByProperty { from { top: 0 } }
@keyframes keptByFallback { from { top: 0 } }
@keyframes "quoted" { from { top: 0 } }
.one { animation: fadeIn 1s ease-in; -webkit-animation-name: fadeIn }
.two { animation-name: missing, fadeIn }
.three { animation: var(--motion, keptByFallback) 1s }
:root { --motion: keptByProperty }

```
