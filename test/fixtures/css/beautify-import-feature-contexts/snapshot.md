## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,15|9,14] whitespace[15,16] ident[16,22] whitespace[22,23] ident[23,26] whitespace[26,27] left-parenthesis[27,28] ident[28,39] colon[39,40] ident[40,49] right-parenthesis[49,50] semicolon[50,51] whitespace[51,52] at-keyword[52,59|53,59] whitespace[59,60] comment[60,69|62,67|60,62]/* string[69,76|70,75] comment[76,87|78,85|76,78]/* ident[87,93] whitespace[93,94] ident[94,97] whitespace[97,98] left-parenthesis[98,99] ident[99,110] colon[110,111] ident[111,120] right-parenthesis[120,121] comment[121,130|123,128|121,123]/* semicolon[130,131] whitespace[131,132] at-keyword[132,139|133,139] whitespace[139,140] function[140,144|140,143] string[144,151|145,150] right-parenthesis[151,152] whitespace[152,153] function[153,162|153,161] ident[162,169] colon[169,170] ident[170,174] right-parenthesis[174,175] whitespace[175,176] ident[176,182] whitespace[182,183] ident[183,186] whitespace[186,187] left-parenthesis[187,188] ident[188,197] colon[197,198] dimension[198,202|198,200|200,202]number right-parenthesis[202,203] comma[203,204] whitespace[204,205] ident[205,210] whitespace[210,211] ident[211,214] whitespace[214,215] left-parenthesis[215,216] ident[216,225] colon[225,226] dimension[226,231|226,229|229,231]number right-parenthesis[231,232] semicolon[232,233] whitespace[233,234] at-keyword[234,240|235,240] whitespace[240,241] ident[241,245] whitespace[245,246] ident[246,252] whitespace[252,253] ident[253,256] whitespace[256,257] left-parenthesis[257,258] ident[258,280] colon[280,281] number[281,283]number right-parenthesis[283,284] comma[284,285] whitespace[285,286] ident[286,290] whitespace[290,291] ident[291,297] whitespace[297,298] ident[298,301] whitespace[301,302] left-parenthesis[302,303] ident[303,325] whitespace[325,326] colon[326,327] whitespace[327,328] number[328,330]number right-parenthesis[330,331] comma[331,332] whitespace[332,333] ident[333,338] whitespace[338,339] ident[339,342] whitespace[342,343] left-parenthesis[343,344] ident[344,349] whitespace[349,350] colon[350,351] whitespace[351,352] dimension[352,357|352,355|355,357]number right-parenthesis[357,358] whitespace[358,359] left-curly-bracket[359,360] right-curly-bracket[360,361] whitespace[361,362] at-keyword[362,375|363,375] whitespace[375,376] ident[376,385] whitespace[385,386] ident[386,392] whitespace[392,393] ident[393,396] whitespace[396,397] left-parenthesis[397,398] ident[398,403] whitespace[403,404] colon[404,405] whitespace[405,406] dimension[406,410|406,408|408,410]number right-parenthesis[410,411] comma[411,412] whitespace[412,413] ident[413,418] whitespace[418,419] ident[419,422] whitespace[422,423] left-parenthesis[423,424] ident[424,429] whitespace[429,430] colon[430,431] whitespace[431,432] dimension[432,437|432,435|435,437]number right-parenthesis[437,438] semicolon[438,439] whitespace[439,440] at-keyword[440,447|441,447] whitespace[447,448] string[448,455|449,454] whitespace[455,456] ident[456,462] whitespace[462,463] ident[463,466] whitespace[466,467] left-parenthesis[467,468] ident[468,482] whitespace[482,483] colon[483,484] whitespace[484,485] number[485,487]number right-parenthesis[487,488] semicolon[488,489] whitespace[489,490] at-keyword[490,496|491,496] whitespace[496,497] left-parenthesis[497,498] ident[498,512] whitespace[512,513] colon[513,514] whitespace[514,515] number[515,517]number right-parenthesis[517,518] comma[518,519] whitespace[519,520] left-parenthesis[520,521] ident[521,529] colon[529,530] whitespace[530,531] number[531,533]number right-parenthesis[533,534] comma[534,535] whitespace[535,536] left-parenthesis[536,537] ident[537,540] whitespace[540,541] ident[541,544] right-parenthesis[544,545] whitespace[545,546] left-curly-bracket[546,547] right-curly-bracket[547,548] whitespace[548,549] end=549
```

## parses: tree

```
Stylesheet[0,549]
  rules[0]: AtRule[0,50] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,15] value="a.css" value[9,14]
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: Ident[16,22] value="screen"
    prelude[4]: Whitespace[22,23] value=" "
    prelude[5]: Ident[23,26] value="and"
    prelude[6]: Whitespace[26,27] value=" "
    prelude[7]: SimpleBlock[27,50] value="("
      value[0]: Ident[28,39] value="orientation"
      value[1]: Colon[39,40] value=":"
      value[2]: Ident[40,49] value="landscape"
  rules[1]: AtRule[52,130] name="import" name[53,59]
    prelude[0]: Whitespace[59,60] value=" "
    prelude[1]: String[69,76] value="a.css" value[70,75]
    prelude[2]: Ident[87,93] value="screen"
    prelude[3]: Whitespace[93,94] value=" "
    prelude[4]: Ident[94,97] value="and"
    prelude[5]: Whitespace[97,98] value=" "
    prelude[6]: SimpleBlock[98,121] value="("
      value[0]: Ident[99,110] value="orientation"
      value[1]: Colon[110,111] value=":"
      value[2]: Ident[111,120] value="landscape"
  rules[2]: AtRule[132,232] name="import" name[133,139]
    prelude[0]: Whitespace[139,140] value=" "
    prelude[1]: Function[140,152] name="url" name[140,143]
      value: String[144,151] value="a.css" value[145,150]
    prelude[2]: Whitespace[152,153] value=" "
    prelude[3]: Function[153,175] name="supports" name[153,161]
      value[0]: Ident[162,169] value="display"
      value[1]: Colon[169,170] value=":"
      value[2]: Ident[170,174] value="grid"
    prelude[4]: Whitespace[175,176] value=" "
    prelude[5]: Ident[176,182] value="screen"
    prelude[6]: Whitespace[182,183] value=" "
    prelude[7]: Ident[183,186] value="and"
    prelude[8]: Whitespace[186,187] value=" "
    prelude[9]: SimpleBlock[187,203] value="("
      value[0]: Ident[188,197] value="min-width"
      value[1]: Colon[197,198] value=":"
      value[2]: Dimension[198,202] name="px" value=0.5 name[200,202] value[198,200]
    prelude[10]: Comma[203,204] value=","
    prelude[11]: Whitespace[204,205] value=" "
    prelude[12]: Ident[205,210] value="print"
    prelude[13]: Whitespace[210,211] value=" "
    prelude[14]: Ident[211,214] value="and"
    prelude[15]: Whitespace[214,215] value=" "
    prelude[16]: SimpleBlock[215,232] value="("
      value[0]: Ident[216,225] value="min-width"
      value[1]: Colon[225,226] value=":"
      value[2]: Dimension[226,231] name="px" value=0.75 name[229,231] value[226,229]
  rules[3]: AtRule[234,361] name="media" name[235,240] block[359,361]
    prelude[0]: Whitespace[240,241] value=" "
    prelude[1]: Ident[241,245] value="only"
    prelude[2]: Whitespace[245,246] value=" "
    prelude[3]: Ident[246,252] value="screen"
    prelude[4]: Whitespace[252,253] value=" "
    prelude[5]: Ident[253,256] value="and"
    prelude[6]: Whitespace[256,257] value=" "
    prelude[7]: SimpleBlock[257,284] value="("
      value[0]: Ident[258,280] value="min-device-pixel-ratio"
      value[1]: Colon[280,281] value=":"
      value[2]: Number[281,283] value=0.5 value[281,283]
    prelude[8]: Comma[284,285] value=","
    prelude[9]: Whitespace[285,286] value=" "
    prelude[10]: Ident[286,290] value="only"
    prelude[11]: Whitespace[290,291] value=" "
    prelude[12]: Ident[291,297] value="screen"
    prelude[13]: Whitespace[297,298] value=" "
    prelude[14]: Ident[298,301] value="and"
    prelude[15]: Whitespace[301,302] value=" "
    prelude[16]: SimpleBlock[302,331] value="("
      value[0]: Ident[303,325] value="min-device-pixel-ratio"
      value[1]: Whitespace[325,326] value=" "
      value[2]: Colon[326,327] value=":"
      value[3]: Whitespace[327,328] value=" "
      value[4]: Number[328,330] value=0.5 value[328,330]
    prelude[17]: Comma[331,332] value=","
    prelude[18]: Whitespace[332,333] value=" "
    prelude[19]: Ident[333,338] value="print"
    prelude[20]: Whitespace[338,339] value=" "
    prelude[21]: Ident[339,342] value="and"
    prelude[22]: Whitespace[342,343] value=" "
    prelude[23]: SimpleBlock[343,358] value="("
      value[0]: Ident[344,349] value="width"
      value[1]: Whitespace[349,350] value=" "
      value[2]: Colon[350,351] value=":"
      value[3]: Whitespace[351,352] value=" "
      value[4]: Dimension[352,357] name="px" value=0.75 name[355,357] value[352,355]
    prelude[24]: Whitespace[358,359] value=" "
  rules[4]: AtRule[362,438] name="custom-media" name[363,375]
    prelude[0]: Whitespace[375,376] value=" "
    prelude[1]: Ident[376,385] value="--feature"
    prelude[2]: Whitespace[385,386] value=" "
    prelude[3]: Ident[386,392] value="screen"
    prelude[4]: Whitespace[392,393] value=" "
    prelude[5]: Ident[393,396] value="and"
    prelude[6]: Whitespace[396,397] value=" "
    prelude[7]: SimpleBlock[397,411] value="("
      value[0]: Ident[398,403] value="width"
      value[1]: Whitespace[403,404] value=" "
      value[2]: Colon[404,405] value=":"
      value[3]: Whitespace[405,406] value=" "
      value[4]: Dimension[406,410] name="px" value=0.5 name[408,410] value[406,408]
    prelude[8]: Comma[411,412] value=","
    prelude[9]: Whitespace[412,413] value=" "
    prelude[10]: Ident[413,418] value="print"
    prelude[11]: Whitespace[418,419] value=" "
    prelude[12]: Ident[419,422] value="and"
    prelude[13]: Whitespace[422,423] value=" "
    prelude[14]: SimpleBlock[423,438] value="("
      value[0]: Ident[424,429] value="width"
      value[1]: Whitespace[429,430] value=" "
      value[2]: Colon[430,431] value=":"
      value[3]: Whitespace[431,432] value=" "
      value[4]: Dimension[432,437] name="px" value=0.75 name[435,437] value[432,435]
  rules[5]: AtRule[440,488] name="import" name[441,447]
    prelude[0]: Whitespace[447,448] value=" "
    prelude[1]: String[448,455] value="a.css" value[449,454]
    prelude[2]: Whitespace[455,456] value=" "
    prelude[3]: Ident[456,462] value="screen"
    prelude[4]: Whitespace[462,463] value=" "
    prelude[5]: Ident[463,466] value="and"
    prelude[6]: Whitespace[466,467] value=" "
    prelude[7]: SimpleBlock[467,488] value="("
      value[0]: Ident[468,482] value="future-feature"
      value[1]: Whitespace[482,483] value=" "
      value[2]: Colon[483,484] value=":"
      value[3]: Whitespace[484,485] value=" "
      value[4]: Number[485,487] value=0.5 value[485,487]
  rules[6]: AtRule[490,548] name="media" name[491,496] block[546,548]
    prelude[0]: Whitespace[496,497] value=" "
    prelude[1]: SimpleBlock[497,518] value="("
      value[0]: Ident[498,512] value="future-feature"
      value[1]: Whitespace[512,513] value=" "
      value[2]: Colon[513,514] value=":"
      value[3]: Whitespace[514,515] value=" "
      value[4]: Number[515,517] value=0.5 value[515,517]
    prelude[2]: Comma[518,519] value=","
    prelude[3]: Whitespace[519,520] value=" "
    prelude[4]: SimpleBlock[520,534] value="("
      value[0]: Ident[521,529] value="--custom"
      value[1]: Colon[529,530] value=":"
      value[2]: Whitespace[530,531] value=" "
      value[3]: Number[531,533] value=0.5 value[531,533]
    prelude[5]: Comma[534,535] value=","
    prelude[6]: Whitespace[535,536] value=" "
    prelude[7]: SimpleBlock[536,545] value="("
      value[0]: Ident[537,540] value="not"
      value[1]: Whitespace[540,541] value=" "
      value[2]: Ident[541,544] value="all"
    prelude[8]: Whitespace[545,546] value=" "
```

## prints {"mode":"beautify"}: code

```
@import "a.css" screen and (orientation: landscape);
@import /* url */ "a.css" /* media */ screen and (orientation: landscape)
  /* end */;
@import url("a.css") supports(display: grid) screen and (min-width: 0.5px),
  print and (min-width: 0.75px);
@media only screen and (min-device-pixel-ratio: 0.5),
  only screen and (min-device-pixel-ratio: 0.5),
  print and (width: 0.75px) {
}
@custom-media --feature screen and (width: 0.5px), print and (width: 0.75px);
@import "a.css" screen and (future-feature : .5);
@media (future-feature : .5), (--custom: .5), (not all) {
}

```

## prints {"mode":"minify"}: code

```
@import "a.css" screen and (orientation:landscape);@import "a.css"screen and (orientation:landscape);@import url(a.css) supports(display:grid) screen and (width>=.5px),print and (width>=.75px);@media only screen and (device-pixel-ratio>=.5),only screen and (device-pixel-ratio>=.5),print and (width:.75px){}@custom-media --feature screen and (width:.5px),print and (width:.75px);@import "a.css" screen and (future-feature:.5);@media (future-feature:.5),(--custom:.5),(not all){}
```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
@import "a.css" screen and
  (orientation: landscape);
@import /* url */ "a.css" /* media */
  screen and (orientation: landscape)
  /* end */;
@import url("a.css")
    supports(display: grid) screen and
    (min-width: 0.5px),
  print and (min-width: 0.75px);
@media only screen and (min-device-pixel-ratio: 0.5),
  only screen and (min-device-pixel-ratio: 0.5),
  print and (width: 0.75px) {
}
@custom-media --feature screen and (width: 0.5px),
  print and (width: 0.75px);
@import "a.css" screen and
  (future-feature : .5);
@media (future-feature : .5),
  (--custom: .5),
  (not all) {
}

```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
@import "a.css" screen and
    (orientation: landscape);
@import /* url */ "a.css" /* media */
    screen and (orientation: landscape)
    /* end */;
@import url("a.css")
        supports(display: grid) screen
        and (min-width: 0.5px),
    print and (min-width: 0.75px);
@media only screen and (min-device-pixel-ratio: 0.5),
    only screen and (min-device-pixel-ratio: 0.5),
    print and (width: 0.75px) {
}
@custom-media --feature screen and (width: 0.5px),
    print and (width: 0.75px);
@import "a.css" screen and
    (future-feature : .5);
@media (future-feature : .5),
    (--custom: .5),
    (not all) {
}

```

## prints {"mode":"beautify","transforms":{"comments":false},"source":"input.css"}: code

```
@import "a.css" screen and (orientation: landscape);
@import "a.css" screen and (orientation: landscape);
@import url("a.css") supports(display: grid) screen and (min-width: 0.5px),
  print and (min-width: 0.75px);
@media only screen and (min-device-pixel-ratio: 0.5),
  only screen and (min-device-pixel-ratio: 0.5),
  print and (width: 0.75px) {
}
@custom-media --feature screen and (width: 0.5px), print and (width: 0.75px);
@import "a.css" screen and (future-feature : .5);
@media (future-feature : .5), (--custom: .5), (not all) {
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
@import "a.css" screen and (orientation:landscape);@import "a.css"screen and (orientation:landscape);@import url(a.css) supports(display:grid) screen and (width>=.5px),print and (width>=.75px);@media only screen and (device-pixel-ratio>=.5),only screen and (device-pixel-ratio>=.5),print and (width:.75px){}@custom-media --feature screen and (width:.5px),print and (width:.75px);@import "a.css" screen and (future-feature:.5);@media (future-feature:.5),(--custom:.5),(not all){}
```

## prints {"mode":"copy"}: code

```
@import "a.css" screen and (orientation:landscape);
@import /* url */"a.css"/* media */screen and (orientation:landscape)/* end */;
@import url("a.css") supports(display:grid) screen and (min-width:.5px), print and (min-width:.75px);
@media only screen and (min-device-pixel-ratio:.5), only screen and (min-device-pixel-ratio : .5), print and (width : .75px) {}
@custom-media --feature screen and (width : .5px), print and (width : .75px);
@import "a.css" screen and (future-feature : .5);
@media (future-feature : .5), (--custom: .5), (not all) {}

```

## prints {"mode":"beautify","printWidth":120,"source":"input.css"}: code

```
@import "a.css" screen and (orientation: landscape);
@import /* url */ "a.css" /* media */ screen and (orientation: landscape) /* end */;
@import url("a.css") supports(display: grid) screen and (min-width: 0.5px), print and (min-width: 0.75px);
@media only screen and (min-device-pixel-ratio: 0.5),
  only screen and (min-device-pixel-ratio: 0.5),
  print and (width: 0.75px) {
}
@custom-media --feature screen and (width: 0.5px), print and (width: 0.75px);
@import "a.css" screen and (future-feature : .5);
@media (future-feature : .5), (--custom: .5), (not all) {
}

```
