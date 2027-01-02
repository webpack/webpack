## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] ident[5,20] colon[20,21] whitespace[21,22] ident[22,31] whitespace[31,32] ident[32,35] semicolon[35,36] whitespace[36,37] ident[37,58] colon[58,59] whitespace[59,60] ident[60,63] whitespace[63,64] right-curly-bracket[64,65] whitespace[65,66] delim[66,67] ident[67,68] whitespace[68,69] left-curly-bracket[69,70] whitespace[70,71] ident[71,86] colon[86,87] whitespace[87,88] ident[88,97] whitespace[97,98] function[98,104|98,103] percentage[104,107|104,106]integer whitespace[107,108] number[108,111]number whitespace[111,112] number[112,114]integer right-parenthesis[114,115] semicolon[115,116] whitespace[116,117] ident[117,138] colon[138,139] whitespace[139,140] function[140,146|140,145] percentage[146,149|146,148]integer whitespace[149,150] number[150,153]number whitespace[153,154] number[154,156]integer right-parenthesis[156,157] whitespace[157,158] right-curly-bracket[158,159] whitespace[159,160] delim[160,161] ident[161,162] whitespace[162,163] left-curly-bracket[163,164] whitespace[164,165] ident[165,180] colon[180,181] whitespace[181,182] ident[182,191] whitespace[191,192] ident[192,195] whitespace[195,196] delim[196,197] ident[197,206] semicolon[206,207] whitespace[207,208] ident[208,229] colon[229,230] whitespace[230,231] ident[231,234] whitespace[234,235] delim[235,236] ident[236,245] whitespace[245,246] right-curly-bracket[246,247] whitespace[247,248] delim[248,249] ident[249,250] whitespace[250,251] left-curly-bracket[251,252] whitespace[252,253] ident[253,268] colon[268,269] whitespace[269,270] ident[270,279] whitespace[279,280] ident[280,283] whitespace[283,284] delim[284,285] ident[285,294] semicolon[294,295] whitespace[295,296] ident[296,317] colon[317,318] whitespace[318,319] ident[319,322] whitespace[322,323] right-curly-bracket[323,324] whitespace[324,325] delim[325,326] ident[326,327] whitespace[327,328] left-curly-bracket[328,329] whitespace[329,330] ident[330,345] colon[345,346] whitespace[346,347] ident[347,356] whitespace[356,357] ident[357,360] semicolon[360,361] whitespace[361,362] ident[362,383] colon[383,384] whitespace[384,385] ident[385,389] whitespace[389,390] right-curly-bracket[390,391] whitespace[391,392] delim[392,393] ident[393,394] whitespace[394,395] left-curly-bracket[395,396] whitespace[396,397] ident[397,412] colon[412,413] whitespace[413,414] ident[414,423] whitespace[423,424] ident[424,427] semicolon[427,428] whitespace[428,429] ident[429,458] colon[458,459] whitespace[459,460] ident[460,465] semicolon[465,466] whitespace[466,467] ident[467,488] colon[488,489] whitespace[489,490] ident[490,493] whitespace[493,494] right-curly-bracket[494,495] whitespace[495,496] delim[496,497] ident[497,498] whitespace[498,499] left-curly-bracket[499,500] whitespace[500,501] ident[501,516] colon[516,517] whitespace[517,518] ident[518,527] whitespace[527,528] function[528,534|528,533] percentage[534,537|534,536]integer whitespace[537,538] number[538,541]number whitespace[541,542] number[542,544]integer right-parenthesis[544,545] semicolon[545,546] whitespace[546,547] ident[547,568] colon[568,569] whitespace[569,570] ident[570,573] whitespace[573,574] right-curly-bracket[574,575] whitespace[575,576] delim[576,577] ident[577,578] whitespace[578,579] left-curly-bracket[579,580] whitespace[580,581] ident[581,596] colon[596,597] whitespace[597,598] ident[598,607] whitespace[607,608] ident[608,611] semicolon[611,612] whitespace[612,613] ident[613,634] colon[634,635] whitespace[635,636] function[636,642|636,641] percentage[642,645|642,644]integer whitespace[645,646] number[646,649]number whitespace[649,650] number[650,652]integer right-parenthesis[652,653] whitespace[653,654] right-curly-bracket[654,655] whitespace[655,656] delim[656,657] ident[657,658] whitespace[658,659] left-curly-bracket[659,660] whitespace[660,661] ident[661,676] colon[676,677] whitespace[677,678] ident[678,687] whitespace[687,688] ident[688,691] whitespace[691,692] right-curly-bracket[692,693] whitespace[693,694] delim[694,695] ident[695,696] whitespace[696,697] left-curly-bracket[697,698] whitespace[698,699] ident[699,714] colon[714,715] whitespace[715,716] ident[716,725] whitespace[725,726] function[726,732|726,731] percentage[732,735|732,734]integer whitespace[735,736] number[736,739]number whitespace[739,740] number[740,742]integer right-parenthesis[742,743] whitespace[743,744] right-curly-bracket[744,745] whitespace[745,746] delim[746,747] ident[747,748] whitespace[748,749] left-curly-bracket[749,750] whitespace[750,751] ident[751,780] colon[780,781] whitespace[781,782] ident[782,787] semicolon[787,788] whitespace[788,789] ident[789,804] colon[804,805] whitespace[805,806] ident[806,815] whitespace[815,816] ident[816,819] semicolon[819,820] whitespace[820,821] ident[821,842] colon[842,843] whitespace[843,844] ident[844,847] whitespace[847,848] right-curly-bracket[848,849] whitespace[849,850] end=850
```

## parses: tree

```
Stylesheet[0,850]
  rules[0]: QualifiedRule[0,65] block[3,65]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    declarations[0]: Declaration[5,35] name="text-decoration" name[5,20] value[22,35]
      value[0]: Ident[22,31] value="underline"
      value[1]: Whitespace[31,32] value=" "
      value[2]: Ident[32,35] value="red"
    declarations[1]: Declaration[37,64] name="text-decoration-color" name[37,58] value[60,63]
      value: Ident[60,63] value="red"
  rules[1]: QualifiedRule[66,159] block[69,159]
    prelude[0]: Delim[66,67] value="."
    prelude[1]: Ident[67,68] value="b"
    prelude[2]: Whitespace[68,69] value=" "
    declarations[0]: Declaration[71,115] name="text-decoration" name[71,86] value[88,115]
      value[0]: Ident[88,97] value="underline"
      value[1]: Whitespace[97,98] value=" "
      value[2]: Function[98,115] name="oklch" name[98,103]
        value[0]: Percentage[104,107] value=70 integer value[104,106]
        value[1]: Whitespace[107,108] value=" "
        value[2]: Number[108,111] value=0.1 value[108,111]
        value[3]: Whitespace[111,112] value=" "
        value[4]: Number[112,114] value=40 integer value[112,114]
    declarations[1]: Declaration[117,158] name="text-decoration-color" name[117,138] value[140,157]
      value: Function[140,157] name="oklch" name[140,145]
        value[0]: Percentage[146,149] value=70 integer value[146,148]
        value[1]: Whitespace[149,150] value=" "
        value[2]: Number[150,153] value=0.1 value[150,153]
        value[3]: Whitespace[153,154] value=" "
        value[4]: Number[154,156] value=40 integer value[154,156]
  rules[2]: QualifiedRule[160,247] block[163,247]
    prelude[0]: Delim[160,161] value="."
    prelude[1]: Ident[161,162] value="c"
    prelude[2]: Whitespace[162,163] value=" "
    declarations[0]: Declaration[165,206] name="text-decoration" important name[165,180] value[182,195]
      value[0]: Ident[182,191] value="underline"
      value[1]: Whitespace[191,192] value=" "
      value[2]: Ident[192,195] value="red"
    declarations[1]: Declaration[208,246] name="text-decoration-color" important name[208,229] value[231,234]
      value: Ident[231,234] value="red"
  rules[3]: QualifiedRule[248,324] block[251,324]
    prelude[0]: Delim[248,249] value="."
    prelude[1]: Ident[249,250] value="d"
    prelude[2]: Whitespace[250,251] value=" "
    declarations[0]: Declaration[253,294] name="text-decoration" important name[253,268] value[270,283]
      value[0]: Ident[270,279] value="underline"
      value[1]: Whitespace[279,280] value=" "
      value[2]: Ident[280,283] value="red"
    declarations[1]: Declaration[296,323] name="text-decoration-color" name[296,317] value[319,322]
      value: Ident[319,322] value="red"
  rules[4]: QualifiedRule[325,391] block[328,391]
    prelude[0]: Delim[325,326] value="."
    prelude[1]: Ident[326,327] value="e"
    prelude[2]: Whitespace[327,328] value=" "
    declarations[0]: Declaration[330,360] name="text-decoration" name[330,345] value[347,360]
      value[0]: Ident[347,356] value="underline"
      value[1]: Whitespace[356,357] value=" "
      value[2]: Ident[357,360] value="red"
    declarations[1]: Declaration[362,390] name="text-decoration-color" name[362,383] value[385,389]
      value: Ident[385,389] value="blue"
  rules[5]: QualifiedRule[392,495] block[395,495]
    prelude[0]: Delim[392,393] value="."
    prelude[1]: Ident[393,394] value="f"
    prelude[2]: Whitespace[394,395] value=" "
    declarations[0]: Declaration[397,427] name="text-decoration" name[397,412] value[414,427]
      value[0]: Ident[414,423] value="underline"
      value[1]: Whitespace[423,424] value=" "
      value[2]: Ident[424,427] value="red"
    declarations[1]: Declaration[429,465] name="-webkit-text-decoration-color" name[429,458] value[460,465]
      value: Ident[460,465] value="green"
    declarations[2]: Declaration[467,494] name="text-decoration-color" name[467,488] value[490,493]
      value: Ident[490,493] value="red"
  rules[6]: QualifiedRule[496,575] block[499,575]
    prelude[0]: Delim[496,497] value="."
    prelude[1]: Ident[497,498] value="g"
    prelude[2]: Whitespace[498,499] value=" "
    declarations[0]: Declaration[501,545] name="text-decoration" name[501,516] value[518,545]
      value[0]: Ident[518,527] value="underline"
      value[1]: Whitespace[527,528] value=" "
      value[2]: Function[528,545] name="oklch" name[528,533]
        value[0]: Percentage[534,537] value=70 integer value[534,536]
        value[1]: Whitespace[537,538] value=" "
        value[2]: Number[538,541] value=0.1 value[538,541]
        value[3]: Whitespace[541,542] value=" "
        value[4]: Number[542,544] value=40 integer value[542,544]
    declarations[1]: Declaration[547,574] name="text-decoration-color" name[547,568] value[570,573]
      value: Ident[570,573] value="red"
  rules[7]: QualifiedRule[576,655] block[579,655]
    prelude[0]: Delim[576,577] value="."
    prelude[1]: Ident[577,578] value="h"
    prelude[2]: Whitespace[578,579] value=" "
    declarations[0]: Declaration[581,611] name="text-decoration" name[581,596] value[598,611]
      value[0]: Ident[598,607] value="underline"
      value[1]: Whitespace[607,608] value=" "
      value[2]: Ident[608,611] value="red"
    declarations[1]: Declaration[613,654] name="text-decoration-color" name[613,634] value[636,653]
      value: Function[636,653] name="oklch" name[636,641]
        value[0]: Percentage[642,645] value=70 integer value[642,644]
        value[1]: Whitespace[645,646] value=" "
        value[2]: Number[646,649] value=0.1 value[646,649]
        value[3]: Whitespace[649,650] value=" "
        value[4]: Number[650,652] value=40 integer value[650,652]
  rules[8]: QualifiedRule[656,693] block[659,693]
    prelude[0]: Delim[656,657] value="."
    prelude[1]: Ident[657,658] value="i"
    prelude[2]: Whitespace[658,659] value=" "
    declarations: Declaration[661,692] name="text-decoration" name[661,676] value[678,691]
      value[0]: Ident[678,687] value="underline"
      value[1]: Whitespace[687,688] value=" "
      value[2]: Ident[688,691] value="red"
  rules[9]: QualifiedRule[694,745] block[697,745]
    prelude[0]: Delim[694,695] value="."
    prelude[1]: Ident[695,696] value="j"
    prelude[2]: Whitespace[696,697] value=" "
    declarations: Declaration[699,744] name="text-decoration" name[699,714] value[716,743]
      value[0]: Ident[716,725] value="underline"
      value[1]: Whitespace[725,726] value=" "
      value[2]: Function[726,743] name="oklch" name[726,731]
        value[0]: Percentage[732,735] value=70 integer value[732,734]
        value[1]: Whitespace[735,736] value=" "
        value[2]: Number[736,739] value=0.1 value[736,739]
        value[3]: Whitespace[739,740] value=" "
        value[4]: Number[740,742] value=40 integer value[740,742]
  rules[10]: QualifiedRule[746,849] block[749,849]
    prelude[0]: Delim[746,747] value="."
    prelude[1]: Ident[747,748] value="k"
    prelude[2]: Whitespace[748,749] value=" "
    declarations[0]: Declaration[751,787] name="-webkit-text-decoration-color" name[751,780] value[782,787]
      value: Ident[782,787] value="green"
    declarations[1]: Declaration[789,819] name="text-decoration" name[789,804] value[806,819]
      value[0]: Ident[806,815] value="underline"
      value[1]: Whitespace[815,816] value=" "
      value[2]: Ident[816,819] value="red"
    declarations[2]: Declaration[821,848] name="text-decoration-color" name[821,842] value[844,847]
      value: Ident[844,847] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  text-decoration: underline red;
  text-decoration-color: red;
}
.b {
  text-decoration: underline oklch(70% 0.1 40);
  text-decoration-color: oklch(70% 0.1 40);
}
.c {
  text-decoration: underline red !important;
  text-decoration-color: red !important;
}
.d {
  text-decoration: underline red !important;
  text-decoration-color: red;
}
.e {
  text-decoration: underline red;
  text-decoration-color: blue;
}
.f {
  text-decoration: underline red;
  -webkit-text-decoration-color: green;
  text-decoration-color: red;
}
.g {
  text-decoration: underline oklch(70% 0.1 40);
  text-decoration-color: red;
}
.h {
  text-decoration: underline red;
  text-decoration-color: oklch(70% 0.1 40);
}
.i {
  text-decoration: underline red;
}
.j {
  text-decoration: underline oklch(70% 0.1 40);
}
.k {
  -webkit-text-decoration-color: green;
  text-decoration: underline red;
  text-decoration-color: red;
}

```

## prints {"mode":"minify"}: code

```
.a{text-decoration:underline red}.b{text-decoration:underline oklch(70% .1 40)}.c{text-decoration:underline red!important}.d{text-decoration:underline red!important;text-decoration-color:red}.e{text-decoration:underline blue}.f{text-decoration:underline red;-webkit-text-decoration-color:green;text-decoration-color:red}.g{text-decoration:underline red}.h{text-decoration:underline oklch(70% .1 40)}.i{text-decoration:underline red}.j{text-decoration:underline oklch(70% .1 40)}.k{-webkit-text-decoration-color:green;text-decoration:underline red}
```

## prints {"mode":"copy"}: code

```
.a { text-decoration: underline red; text-decoration-color: red }
.b { text-decoration: underline oklch(70% 0.1 40); text-decoration-color: oklch(70% 0.1 40) }
.c { text-decoration: underline red !important; text-decoration-color: red !important }
.d { text-decoration: underline red !important; text-decoration-color: red }
.e { text-decoration: underline red; text-decoration-color: blue }
.f { text-decoration: underline red; -webkit-text-decoration-color: green; text-decoration-color: red }
.g { text-decoration: underline oklch(70% 0.1 40); text-decoration-color: red }
.h { text-decoration: underline red; text-decoration-color: oklch(70% 0.1 40) }
.i { text-decoration: underline red }
.j { text-decoration: underline oklch(70% 0.1 40) }
.k { -webkit-text-decoration-color: green; text-decoration: underline red; text-decoration-color: red }

```

## prints {"mode":"minify","environment":{"browsers":["chrome 30"]}}: code

```
.a{text-decoration:underline;text-decoration-color:red}.b{text-decoration:underline;text-decoration-color:#d4896e;text-decoration-color:oklch(70% .1 40)}.c{text-decoration:underline!important;text-decoration-color:red!important}.d{text-decoration:underline!important;text-decoration-color:red!important;text-decoration-color:red}.e{text-decoration:underline;text-decoration-color:blue}.f{text-decoration:underline;text-decoration-color:red}.g{text-decoration:underline;text-decoration-color:oklch(70% .1 40);text-decoration-color:red}.h{text-decoration:underline;text-decoration-color:red;text-decoration-color:oklch(70% .1 40)}.i{text-decoration:underline;text-decoration-color:red}.j{text-decoration:underline;text-decoration-color:#d4896e;text-decoration-color:oklch(70% .1 40)}.k{text-decoration:underline;text-decoration-color:red}
```

## prints {"mode":"minify","environment":{"browsers":["safari 8"]}}: code

```
.a{text-decoration:underline;-webkit-text-decoration-color:red;text-decoration-color:red}.b{text-decoration:underline;text-decoration-color:#d4896e;-webkit-text-decoration-color:#d4896e;-webkit-text-decoration-color:oklch(70% .1 40);text-decoration-color:oklch(70% .1 40)}.c{text-decoration:underline!important;-webkit-text-decoration-color:red!important;text-decoration-color:red!important}.d{text-decoration:underline!important;-webkit-text-decoration-color:red!important;text-decoration-color:red!important;-webkit-text-decoration-color:red;text-decoration-color:red}.e{text-decoration:underline;-webkit-text-decoration-color:blue;text-decoration-color:blue}.f{text-decoration:underline;-webkit-text-decoration-color:green;text-decoration-color:red}.g{text-decoration:underline;-webkit-text-decoration-color:oklch(70% .1 40);text-decoration-color:oklch(70% .1 40);-webkit-text-decoration-color:red;text-decoration-color:red}.h{text-decoration:underline;-webkit-text-decoration-color:red;text-decoration-color:red;-webkit-text-decoration-color:oklch(70% .1 40);text-decoration-color:oklch(70% .1 40)}.i{text-decoration:underline;-webkit-text-decoration-color:red;text-decoration-color:red}.j{text-decoration:underline;-webkit-text-decoration-color:#d4896e;text-decoration-color:#d4896e;-webkit-text-decoration-color:oklch(70% .1 40);text-decoration-color:oklch(70% .1 40)}.k{text-decoration:underline;-webkit-text-decoration-color:red;text-decoration-color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 30"]},"transforms":{"removeDeadRules":false}}: code

```
.a{text-decoration:underline;text-decoration-color:red;text-decoration-color:red}.b{text-decoration:underline;text-decoration-color:#d4896e;text-decoration-color:oklch(70% .1 40);text-decoration-color:#d4896e;text-decoration-color:oklch(70% .1 40)}.c{text-decoration:underline!important;text-decoration-color:red!important;text-decoration-color:red!important}.d{text-decoration:underline!important;text-decoration-color:red!important;text-decoration-color:red}.e{text-decoration:underline;text-decoration-color:red;text-decoration-color:blue}.f{text-decoration:underline;text-decoration-color:red;text-decoration-color:red}.g{text-decoration:underline;text-decoration-color:#d4896e;text-decoration-color:oklch(70% .1 40);text-decoration-color:red}.h{text-decoration:underline;text-decoration-color:red;text-decoration-color:oklch(70% .1 40)}.i{text-decoration:underline;text-decoration-color:red}.j{text-decoration:underline;text-decoration-color:#d4896e;text-decoration-color:oklch(70% .1 40)}.k{text-decoration:underline;text-decoration-color:red;text-decoration-color:red}
```
