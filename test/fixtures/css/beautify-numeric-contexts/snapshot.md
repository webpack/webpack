## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,17] colon[17,18] dimension[18,23|18,21|21,23]number right-parenthesis[23,24] whitespace[24,25] left-curly-bracket[25,26] whitespace[26,27] delim[27,28] ident[28,29] whitespace[29,30] left-curly-bracket[30,31] whitespace[31,32] ident[32,39] colon[39,40] number[40,45]number semicolon[45,46] whitespace[46,47] ident[47,50] colon[50,51] dimension[51,58|51,56|56,58]number semicolon[58,59] whitespace[59,60] ident[60,67] colon[67,68] number[68,71]number semicolon[71,72] whitespace[72,73] ident[73,81] colon[81,82] whitespace[82,83] number[83,88]number semicolon[88,89] whitespace[89,90] ident[90,95] colon[95,96] function[96,100|96,99] ident[100,106] comma[106,107] dimension[107,114|107,112|112,114]number right-parenthesis[114,115] semicolon[115,116] whitespace[116,117] right-curly-bracket[117,118] whitespace[118,119] right-curly-bracket[119,120] whitespace[120,121] at-keyword[121,127|122,127] whitespace[127,128] ident[128,134] whitespace[134,135] left-curly-bracket[135,136] whitespace[136,137] delim[137,138] ident[138,139] whitespace[139,140] left-curly-bracket[140,141] whitespace[141,142] ident[142,149] colon[149,150] number[150,155]number semicolon[155,156] whitespace[156,157] ident[157,162] colon[162,163] dimension[163,170|163,168|168,170]number semicolon[170,171] whitespace[171,172] ident[172,178] colon[178,179] dimension[179,190|179,188|188,190]number semicolon[190,191] whitespace[191,192] right-curly-bracket[192,193] whitespace[193,194] right-curly-bracket[194,195] whitespace[195,196] at-keyword[196,210|197,210] whitespace[210,211] ident[211,216] whitespace[216,217] left-curly-bracket[217,218] whitespace[218,219] ident[219,222] colon[222,223] number[223,226]number whitespace[226,227] string[227,230|228,229] semicolon[230,231] whitespace[231,232] ident[232,237] colon[237,238] number[238,241]number whitespace[241,242] number[242,245]number semicolon[245,246] whitespace[246,247] ident[247,253] colon[253,254] ident[254,259] whitespace[259,260] number[260,263]number semicolon[263,264] whitespace[264,265] right-curly-bracket[265,266] whitespace[266,267] at-keyword[267,277|268,277] whitespace[277,278] left-curly-bracket[278,279] whitespace[279,280] ident[280,291] colon[291,292] number[292,295]number semicolon[295,296] whitespace[296,297] ident[297,300] colon[300,301] function[301,305|301,304] string[305,317|306,316] right-parenthesis[317,318] semicolon[318,319] whitespace[319,320] right-curly-bracket[320,321] whitespace[321,322] delim[322,323] ident[323,324] whitespace[324,325] left-curly-bracket[325,326] whitespace[326,327] ident[327,334] colon[334,335] number[335,336]integer delim[336,337] semicolon[337,338] whitespace[338,339] ident[339,344] colon[344,345] number[345,346]integer delim[346,347] ident[347,351] semicolon[351,352] whitespace[352,353] ident[353,358] colon[358,359] function[359,363|359,362] number[363,366]number whitespace[366,367] number[367,370]number whitespace[370,371] number[371,374]number right-parenthesis[374,375] semicolon[375,376] whitespace[376,377] ident[377,386] colon[386,387] function[387,397|387,396] dimension[397,404|397,402|402,404]number comma[404,405] dimension[405,410|405,408|408,410]number right-parenthesis[410,411] semicolon[411,412] whitespace[412,413] right-curly-bracket[413,414] whitespace[414,415] at-keyword[415,424|416,424] whitespace[424,425] left-parenthesis[425,426] ident[426,433] colon[433,434] number[434,437]number right-parenthesis[437,438] whitespace[438,439] ident[439,441] whitespace[441,442] left-parenthesis[442,443] ident[443,450] colon[450,451] number[451,454]number right-parenthesis[454,455] whitespace[455,456] left-curly-bracket[456,457] right-curly-bracket[457,458] whitespace[458,459] at-keyword[459,465|460,465] whitespace[465,466] left-parenthesis[466,467] ident[467,472] colon[472,473] number[473,476]number right-parenthesis[476,477] comma[477,478] whitespace[478,479] left-parenthesis[479,480] ident[480,489] colon[489,490] dimension[490,495|490,493|493,495]number right-parenthesis[495,496] comma[496,497] whitespace[497,498] left-parenthesis[498,499] ident[499,506] colon[506,507] dimension[507,512|507,510|510,512]number right-parenthesis[512,513] whitespace[513,514] left-curly-bracket[514,515] right-curly-bracket[515,516] whitespace[516,517] at-keyword[517,526|518,526] whitespace[526,527] left-parenthesis[527,528] ident[528,533] colon[533,534] dimension[534,544|534,542|542,544]number whitespace[544,545] comment[545,555|547,553|545,547]/* right-parenthesis[555,556] whitespace[556,557] left-curly-bracket[557,558] right-curly-bracket[558,559] whitespace[559,560] at-keyword[560,566|561,566] whitespace[566,567] left-parenthesis[567,568] ident[568,577] colon[577,578] dimension[578,588|578,586|586,588]number whitespace[588,589] comment[589,599|591,597|589,591]/* right-parenthesis[599,600] whitespace[600,601] left-curly-bracket[601,602] right-curly-bracket[602,603] whitespace[603,604] end=604
```

## parses: tree

```
Stylesheet[0,604]
  rules[0]: AtRule[0,120] name="supports" name[1,9] block[25,120]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,17] value="margin"
      value[1]: Colon[17,18] value=":"
      value[2]: Dimension[18,23] name="px" value=0.5 name[21,23] value[18,21]
    prelude[2]: Whitespace[24,25] value=" "
    rules: QualifiedRule[27,118] block[30,118]
      prelude[0]: Delim[27,28] value="."
      prelude[1]: Ident[28,29] value="a"
      prelude[2]: Whitespace[29,30] value=" "
      declarations[0]: Declaration[32,45] name="opacity" name[32,39] value[40,45]
        value: Number[40,45] value=1 value[40,45]
      declarations[1]: Declaration[47,58] name="top" name[47,50] value[51,58]
        value: Dimension[51,58] name="px" value=0 name[56,58] value[51,56]
      declarations[2]: Declaration[60,71] name="z-index" name[60,67] value[68,71]
        value: Number[68,71] value=1 value[68,71]
      declarations[3]: Declaration[73,88] name="--opaque" name[73,81] value[83,88]
        value: Number[83,88] value=1 value[83,88]
      declarations[4]: Declaration[90,115] name="width" name[90,95] value[96,115]
        value: Function[96,115] name="var" name[96,99]
          value[0]: Ident[100,106] value="--size"
          value[1]: Comma[106,107] value=","
          value[2]: Dimension[107,114] name="px" value=1 name[112,114] value[107,112]
  rules[1]: AtRule[121,195] name="media" name[122,127] block[135,195]
    prelude[0]: Whitespace[127,128] value=" "
    prelude[1]: Ident[128,134] value="screen"
    prelude[2]: Whitespace[134,135] value=" "
    rules: QualifiedRule[137,193] block[140,193]
      prelude[0]: Delim[137,138] value="."
      prelude[1]: Ident[138,139] value="b"
      prelude[2]: Whitespace[139,140] value=" "
      declarations[0]: Declaration[142,155] name="opacity" name[142,149] value[150,155]
        value: Number[150,155] value=0 value[150,155]
      declarations[1]: Declaration[157,170] name="width" name[157,162] value[163,170]
        value: Dimension[163,170] name="px" value=100 name[168,170] value[163,168]
      declarations[2]: Declaration[172,190] name="margin" name[172,178] value[179,190]
        value: Dimension[179,190] name="px" value=1.2 name[188,190] value[179,188]
  rules[2]: AtRule[196,266] name="counter-style" name[197,210] block[217,266]
    prelude[0]: Whitespace[210,211] value=" "
    prelude[1]: Ident[211,216] value="count"
    prelude[2]: Whitespace[216,217] value=" "
    declarations[0]: Declaration[219,230] name="pad" name[219,222] value[223,230]
      value[0]: Number[223,226] value=1 value[223,226]
      value[1]: Whitespace[226,227] value=" "
      value[2]: String[227,230] value="x" value[228,229]
    declarations[1]: Declaration[232,245] name="range" name[232,237] value[238,245]
      value[0]: Number[238,241] value=1 value[238,241]
      value[1]: Whitespace[241,242] value=" "
      value[2]: Number[242,245] value=2 value[242,245]
    declarations[2]: Declaration[247,263] name="system" name[247,253] value[254,263]
      value[0]: Ident[254,259] value="fixed"
      value[1]: Whitespace[259,260] value=" "
      value[2]: Number[260,263] value=1 value[260,263]
  rules[3]: AtRule[267,321] name="font-face" name[268,277] block[278,321]
    prelude: Whitespace[277,278] value=" "
    declarations[0]: Declaration[280,295] name="font-weight" name[280,291] value[292,295]
      value: Number[292,295] value=1 value[292,295]
    declarations[1]: Declaration[297,318] name="src" name[297,300] value[301,318]
      value: Function[301,318] name="url" name[301,304]
        value: String[305,317] value="1.000.woff" value[306,316]
  rules[4]: QualifiedRule[322,414] block[325,414]
    prelude[0]: Delim[322,323] value="."
    prelude[1]: Ident[323,324] value="c"
    prelude[2]: Whitespace[324,325] value=" "
    declarations[0]: Declaration[327,337] name="opacity" name[327,334] value[335,337]
      value[0]: Number[335,336] value=1 integer value[335,336]
      value[1]: Delim[336,337] value="."
    declarations[1]: Declaration[339,351] name="width" name[339,344] value[345,351]
      value[0]: Number[345,346] value=1 integer value[345,346]
      value[1]: Delim[346,347] value="."
      value[2]: Ident[347,351] value="e1px"
    declarations[2]: Declaration[353,375] name="color" name[353,358] value[359,375]
      value: Function[359,375] name="rgb" name[359,362]
        value[0]: Number[363,366] value=1 value[363,366]
        value[1]: Whitespace[366,367] value=" "
        value[2]: Number[367,370] value=2 value[367,370]
        value[3]: Whitespace[370,371] value=" "
        value[4]: Number[371,374] value=3 value[371,374]
    declarations[3]: Declaration[377,411] name="transform" name[377,386] value[387,411]
      value: Function[387,411] name="translate" name[387,396]
        value[0]: Dimension[397,404] name="px" value=1 name[402,404] value[397,402]
        value[1]: Comma[404,405] value=","
        value[2]: Dimension[405,410] name="px" value=0 name[408,410] value[405,408]
  rules[5]: AtRule[415,458] name="supports" name[416,424] block[456,458]
    prelude[0]: Whitespace[424,425] value=" "
    prelude[1]: SimpleBlock[425,438] value="("
      value[0]: Ident[426,433] value="z-index"
      value[1]: Colon[433,434] value=":"
      value[2]: Number[434,437] value=1 value[434,437]
    prelude[2]: Whitespace[438,439] value=" "
    prelude[3]: Ident[439,441] value="or"
    prelude[4]: Whitespace[441,442] value=" "
    prelude[5]: SimpleBlock[442,455] value="("
      value[0]: Ident[443,450] value="opacity"
      value[1]: Colon[450,451] value=":"
      value[2]: Number[451,454] value=1 value[451,454]
    prelude[6]: Whitespace[455,456] value=" "
  rules[6]: AtRule[459,516] name="media" name[460,465] block[514,516]
    prelude[0]: Whitespace[465,466] value=" "
    prelude[1]: SimpleBlock[466,477] value="("
      value[0]: Ident[467,472] value="color"
      value[1]: Colon[472,473] value=":"
      value[2]: Number[473,476] value=1 value[473,476]
    prelude[2]: Comma[477,478] value=","
    prelude[3]: Whitespace[478,479] value=" "
    prelude[4]: SimpleBlock[479,496] value="("
      value[0]: Ident[480,489] value="min-width"
      value[1]: Colon[489,490] value=":"
      value[2]: Dimension[490,495] name="em" value=0.5 name[493,495] value[490,493]
    prelude[5]: Comma[496,497] value=","
    prelude[6]: Whitespace[497,498] value=" "
    prelude[7]: SimpleBlock[498,513] value="("
      value[0]: Ident[499,506] value="unknown"
      value[1]: Colon[506,507] value=":"
      value[2]: Dimension[507,512] name="em" value=0.5 name[510,512] value[507,510]
    prelude[8]: Whitespace[513,514] value=" "
  rules[7]: AtRule[517,559] name="supports" name[518,526] block[557,559]
    prelude[0]: Whitespace[526,527] value=" "
    prelude[1]: SimpleBlock[527,556] value="("
      value[0]: Ident[528,533] value="width"
      value[1]: Colon[533,534] value=":"
      value[2]: Dimension[534,544] name="PX" value=1 name[542,544] value[534,542]
      value[3]: Whitespace[544,545] value=" "
    prelude[2]: Whitespace[556,557] value=" "
  rules[8]: AtRule[560,603] name="media" name[561,566] block[601,603]
    prelude[0]: Whitespace[566,567] value=" "
    prelude[1]: SimpleBlock[567,600] value="("
      value[0]: Ident[568,577] value="min-width"
      value[1]: Colon[577,578] value=":"
      value[2]: Dimension[578,588] name="PX" value=1 name[586,588] value[578,586]
      value[3]: Whitespace[588,589] value=" "
    prelude[2]: Whitespace[600,601] value=" "
```

## prints {"mode":"beautify"}: code

```
@supports (margin: 0.5px) {
  .a {
    opacity: 1;
    top: 0px;
    z-index: 1.0;
    --opaque: 1.000;
    width: var(--size, 1.000px);
  }
}
@media screen {
  .b {
    opacity: 0;
    width: 1e2px;
    margin: 0001.2px;
  }
}
@counter-style count {
  pad: 1.0 "x";
  range: 1.0 2.0;
  system: fixed 1.0;
}
@font-face {
  font-weight: 1.0;
  src: url("1.000.woff");
}
.c {
  opacity: 1.;
  width: 1.e1px;
  color: rgb(1 2 3);
  transform: translate(1px, 0px);
}
@supports (z-index: 1.0) or (opacity: 1.0) {
}
@media (color: 1.0), (min-width: 0.5em), (unknown:.50em) {
}
@supports (width: 1px /* keep */) {
}
@media (min-width:1px /* keep */) {
}

```

## prints {"mode":"minify"}: code

```
@supports(margin:.5px){.a{opacity:1;z-index:1.0;--opaque:1.000;width:var(--size,1px);top:0}}@media screen{.b{opacity:0;width:100px;margin:1.2px}}@counter-style count{pad:1"x";range:1 2;system:fixed 1}@font-face{font-weight:1;src:url(1.000.woff)}.c{opacity:1.;color:#010203;width:1.e1px;transform:translate(1px)}
```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
@supports (margin: 0.5px) {
  .a {
    opacity: 1;
    top: 0px;
    z-index: 1.0;
    --opaque: 1.000;
    width: var(--size, 1.000px);
  }
}
@media screen {
  .b {
    opacity: 0;
    width: 1e2px;
    margin: 0001.2px;
  }
}
@counter-style count {
  pad: 1.0 "x";
  range: 1.0 2.0;
  system: fixed 1.0;
}
@font-face {
  font-weight: 1.0;
  src: url("1.000.woff");
}
.c {
  opacity: 1.;
  width: 1.e1px;
  color: rgb(1 2 3);
  transform: translate(1px, 0px);
}
@supports (z-index: 1.0) or
  (opacity: 1.0) {
}
@media (color: 1.0),
  (min-width: 0.5em),
  (unknown:.50em) {
}
@supports (width: 1px /* keep */) {
}
@media (min-width:1px /* keep */) {
}

```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
@supports (margin: 0.5px) {
    .a {
        opacity: 1;
        top: 0px;
        z-index: 1.0;
        --opaque: 1.000;
        width: var(--size, 1.000px);
    }
}
@media screen {
    .b {
        opacity: 0;
        width: 1e2px;
        margin: 0001.2px;
    }
}
@counter-style count {
    pad: 1.0 "x";
    range: 1.0 2.0;
    system: fixed 1.0;
}
@font-face {
    font-weight: 1.0;
    src: url("1.000.woff");
}
.c {
    opacity: 1.;
    width: 1.e1px;
    color: rgb(1 2 3);
    transform: translate(1px, 0px);
}
@supports (z-index: 1.0) or
    (opacity: 1.0) {
}
@media (color: 1.0),
    (min-width: 0.5em),
    (unknown:.50em) {
}
@supports (width: 1px /* keep */) {
}
@media (min-width:1px /* keep */) {
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
@supports(margin:.5px){.a{opacity:1;z-index:1.0;--opaque:1.000;width:var(--size,1px);top:0}}@media screen{.b{opacity:0;width:100px;margin:1.2px}}@counter-style count{pad:1"x";range:1 2;system:fixed 1}@font-face{font-weight:1;src:url(1.000.woff)}.c{opacity:1.;color:#010203;width:1.e1px;transform:translate(1px)}
```

## prints {"mode":"copy"}: code

```
@supports (margin:.50px) { .a { opacity:1.000; top:0.000px; z-index:1.0; --opaque: 1.000; width:var(--size,1.000px); } }
@media screen { .b { opacity:0.000; width:1E+02px; margin:0001.2000px; } }
@counter-style count { pad:1.0 "x"; range:1.0 2.0; system:fixed 1.0; }
@font-face { font-weight:1.0; src:url("1.000.woff"); }
.c { opacity:1.; width:1.e1px; color:rgb(1.0 2.0 3.0); transform:translate(1.000px,0.0px); }
@supports (z-index:1.0) or (opacity:1.0) {}
@media (color:1.0), (min-width:.50em), (unknown:.50em) {}
@supports (width:1.00E+00PX /* keep */) {}
@media (min-width:1.00E+00PX /* keep */) {}

```

## prints {"mode":"beautify","transforms":{"foldCase":false},"source":"input.css"}: code

```
@supports (margin: 0.5px) {
  .a {
    opacity: 1;
    top: 0px;
    z-index: 1.0;
    --opaque: 1.000;
    width: var(--size, 1.000px);
  }
}
@media screen {
  .b {
    opacity: 0;
    width: 1e2px;
    margin: 0001.2px;
  }
}
@counter-style count {
  pad: 1.0 "x";
  range: 1.0 2.0;
  system: fixed 1.0;
}
@font-face {
  font-weight: 1.0;
  src: url("1.000.woff");
}
.c {
  opacity: 1.;
  width: 1.e1px;
  color: rgb(1 2 3);
  transform: translate(1px, 0px);
}
@supports (z-index: 1.0) or (opacity: 1.0) {
}
@media (color: 1.0), (min-width: 0.5em), (unknown:.50em) {
}
@supports (width: 1PX /* keep */) {
}
@media (min-width:1PX /* keep */) {
}

```
