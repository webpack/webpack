## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,9] left-parenthesis[9,10] whitespace[10,14] ident[14,23] colon[23,24] dimension[24,29|24,27|27,29]integer whitespace[29,33] right-parenthesis[33,34] whitespace[34,40] left-curly-bracket[40,41] right-curly-bracket[41,42] whitespace[42,43] at-keyword[43,49|44,49] whitespace[49,52] left-parenthesis[52,53] whitespace[53,56] ident[56,65] colon[65,66] dimension[66,71|66,69|69,71]integer right-parenthesis[71,72] whitespace[72,73] ident[73,76] whitespace[76,77] left-parenthesis[77,78] whitespace[78,83] ident[83,94] colon[94,95] whitespace[95,99] ident[99,108] right-parenthesis[108,109] left-curly-bracket[109,110] right-curly-bracket[110,111] whitespace[111,112] at-keyword[112,118|113,118] whitespace[118,119] left-parenthesis[119,120] ident[120,129] colon[129,130] whitespace[130,131] dimension[131,136|131,134|134,136]integer right-parenthesis[136,137] comma[137,138] whitespace[138,139] ident[139,147] whitespace[147,148] ident[148,151] whitespace[151,152] left-parenthesis[152,153] ident[153,164] colon[164,165] whitespace[165,166] ident[166,175] right-parenthesis[175,176] whitespace[176,177] left-curly-bracket[177,178] right-curly-bracket[178,179] whitespace[179,180] at-keyword[180,186|181,186] whitespace[186,190] ident[190,193] whitespace[193,199] ident[199,202] whitespace[202,207] ident[207,210] whitespace[210,211] left-parenthesis[211,212] whitespace[212,215] ident[215,225] whitespace[225,229] right-parenthesis[229,230] whitespace[230,231] left-curly-bracket[231,232] right-curly-bracket[232,233] whitespace[233,234] at-keyword[234,240|235,240] whitespace[240,241] left-parenthesis[241,242] whitespace[242,245] ident[245,248] whitespace[248,253] ident[253,256] whitespace[256,260] right-parenthesis[260,261] whitespace[261,265] ident[265,268] whitespace[268,273] left-parenthesis[273,274] whitespace[274,277] ident[277,287] whitespace[287,295] right-parenthesis[295,296] whitespace[296,297] left-curly-bracket[297,298] right-curly-bracket[298,299] whitespace[299,300] at-keyword[300,306|301,306] whitespace[306,307] left-parenthesis[307,308] whitespace[308,310] ident[310,313] whitespace[313,314] left-parenthesis[314,315] whitespace[315,318] ident[318,324] whitespace[324,329] ident[329,332] whitespace[332,335] left-parenthesis[335,336] whitespace[336,338] ident[338,343] whitespace[343,345] right-parenthesis[345,346] whitespace[346,348] right-parenthesis[348,349] whitespace[349,352] right-parenthesis[352,353] whitespace[353,355] comma[355,356] whitespace[356,359] ident[359,364] whitespace[364,365] ident[365,368] whitespace[368,371] left-parenthesis[371,372] whitespace[372,374] ident[374,379] whitespace[379,380] right-parenthesis[380,381] left-curly-bracket[381,382] right-curly-bracket[382,383] whitespace[383,384] at-keyword[384,390|385,390] whitespace[390,394] ident[394,400] whitespace[400,403] ident[403,406] whitespace[406,407] left-parenthesis[407,408] whitespace[408,411] ident[411,430] colon[430,431] whitespace[431,436] number[436,438]integer delim[438,439] number[439,440]integer whitespace[440,443] right-parenthesis[443,444] comma[444,445] whitespace[445,448] ident[448,454] whitespace[454,458] ident[458,461] whitespace[461,462] left-parenthesis[462,463] ident[463,482] colon[482,483] number[483,485]integer delim[485,486] number[486,488]integer whitespace[488,490] right-parenthesis[490,491] whitespace[491,492] left-curly-bracket[492,493] right-curly-bracket[493,494] whitespace[494,496] at-keyword[496,502|497,502] whitespace[502,505] left-parenthesis[505,506] whitespace[506,508] ident[508,538] colon[538,539] number[539,540]integer right-parenthesis[540,541] comma[541,542] whitespace[542,552] left-parenthesis[552,553] ident[553,580] colon[580,581] whitespace[581,582] number[582,583]integer whitespace[583,591] right-parenthesis[591,592] comma[592,593] whitespace[593,603] left-parenthesis[603,604] ident[604,618] colon[618,619] whitespace[619,630] dimension[630,635|630,631|631,635]integer right-parenthesis[635,636] comma[636,637] whitespace[637,647] left-parenthesis[647,648] ident[648,662] colon[662,663] whitespace[663,664] dimension[664,670|664,667|667,670]integer whitespace[670,675] right-parenthesis[675,676] left-curly-bracket[676,677] right-curly-bracket[677,678] whitespace[678,679] end=679
```

## parses: tree

```
Stylesheet[0,679]
  rules[0]: AtRule[0,42] name="media" name[1,6] block[40,42]
    prelude[0]: Whitespace[6,9] value="   "
    prelude[1]: SimpleBlock[9,34] value="("
      value[0]: Whitespace[10,14] value="    "
      value[1]: Ident[14,23] value="max-width"
      value[2]: Colon[23,24] value=":"
      value[3]: Dimension[24,29] name="px" value=600 integer name[27,29] value[24,27]
      value[4]: Whitespace[29,33] value="    "
    prelude[2]: Whitespace[34,40] value="      "
  rules[1]: AtRule[43,111] name="media" name[44,49] block[109,111]
    prelude[0]: Whitespace[49,52] value="   "
    prelude[1]: SimpleBlock[52,72] value="("
      value[0]: Whitespace[53,56] value="   "
      value[1]: Ident[56,65] value="min-width"
      value[2]: Colon[65,66] value=":"
      value[3]: Dimension[66,71] name="px" value=700 integer name[69,71] value[66,69]
    prelude[2]: Whitespace[72,73] value=" "
    prelude[3]: Ident[73,76] value="and"
    prelude[4]: Whitespace[76,77] value=" "
    prelude[5]: SimpleBlock[77,109] value="("
      value[0]: Whitespace[78,83] value="     "
      value[1]: Ident[83,94] value="orientation"
      value[2]: Colon[94,95] value=":"
      value[3]: Whitespace[95,99] value="    "
      value[4]: Ident[99,108] value="landscape"
  rules[2]: AtRule[112,179] name="media" name[113,118] block[177,179]
    prelude[0]: Whitespace[118,119] value=" "
    prelude[1]: SimpleBlock[119,137] value="("
      value[0]: Ident[120,129] value="min-width"
      value[1]: Colon[129,130] value=":"
      value[2]: Whitespace[130,131] value=" "
      value[3]: Dimension[131,136] name="px" value=700 integer name[134,136] value[131,134]
    prelude[2]: Comma[137,138] value=","
    prelude[3]: Whitespace[138,139] value=" "
    prelude[4]: Ident[139,147] value="handheld"
    prelude[5]: Whitespace[147,148] value=" "
    prelude[6]: Ident[148,151] value="and"
    prelude[7]: Whitespace[151,152] value=" "
    prelude[8]: SimpleBlock[152,176] value="("
      value[0]: Ident[153,164] value="orientation"
      value[1]: Colon[164,165] value=":"
      value[2]: Whitespace[165,166] value=" "
      value[3]: Ident[166,175] value="landscape"
    prelude[9]: Whitespace[176,177] value=" "
  rules[3]: AtRule[180,233] name="media" name[181,186] block[231,233]
    prelude[0]: Whitespace[186,190] value="    "
    prelude[1]: Ident[190,193] value="not"
    prelude[2]: Whitespace[193,199] value="      "
    prelude[3]: Ident[199,202] value="all"
    prelude[4]: Whitespace[202,207] value="     "
    prelude[5]: Ident[207,210] value="and"
    prelude[6]: Whitespace[210,211] value=" "
    prelude[7]: SimpleBlock[211,230] value="("
      value[0]: Whitespace[212,215] value="   "
      value[1]: Ident[215,225] value="monochrome"
      value[2]: Whitespace[225,229] value="    "
    prelude[8]: Whitespace[230,231] value=" "
  rules[4]: AtRule[234,299] name="media" name[235,240] block[297,299]
    prelude[0]: Whitespace[240,241] value=" "
    prelude[1]: SimpleBlock[241,261] value="("
      value[0]: Whitespace[242,245] value="   "
      value[1]: Ident[245,248] value="not"
      value[2]: Whitespace[248,253] value="     "
      value[3]: Ident[253,256] value="all"
      value[4]: Whitespace[256,260] value="    "
    prelude[2]: Whitespace[261,265] value="    "
    prelude[3]: Ident[265,268] value="and"
    prelude[4]: Whitespace[268,273] value="     "
    prelude[5]: SimpleBlock[273,296] value="("
      value[0]: Whitespace[274,277] value="   "
      value[1]: Ident[277,287] value="monochrome"
      value[2]: Whitespace[287,295] value="        "
    prelude[6]: Whitespace[296,297] value=" "
  rules[5]: AtRule[300,383] name="media" name[301,306] block[381,383]
    prelude[0]: Whitespace[306,307] value=" "
    prelude[1]: SimpleBlock[307,353] value="("
      value[0]: Whitespace[308,310] value="  "
      value[1]: Ident[310,313] value="not"
      value[2]: Whitespace[313,314] value=" "
      value[3]: SimpleBlock[314,349] value="("
        value[0]: Whitespace[315,318] value="   "
        value[1]: Ident[318,324] value="screen"
        value[2]: Whitespace[324,329] value="     "
        value[3]: Ident[329,332] value="and"
        value[4]: Whitespace[332,335] value="   "
        value[5]: SimpleBlock[335,346] value="("
          value[0]: Whitespace[336,338] value="  "
          value[1]: Ident[338,343] value="color"
          value[2]: Whitespace[343,345] value="  "
        value[6]: Whitespace[346,348] value="  "
      value[4]: Whitespace[349,352] value="   "
    prelude[2]: Whitespace[353,355] value="  "
    prelude[3]: Comma[355,356] value=","
    prelude[4]: Whitespace[356,359] value="   "
    prelude[5]: Ident[359,364] value="print"
    prelude[6]: Whitespace[364,365] value=" "
    prelude[7]: Ident[365,368] value="and"
    prelude[8]: Whitespace[368,371] value="   "
    prelude[9]: SimpleBlock[371,381] value="("
      value[0]: Whitespace[372,374] value="  "
      value[1]: Ident[374,379] value="color"
      value[2]: Whitespace[379,380] value=" "
  rules[6]: AtRule[384,494] name="media" name[385,390] block[492,494]
    prelude[0]: Whitespace[390,394] value="    "
    prelude[1]: Ident[394,400] value="screen"
    prelude[2]: Whitespace[400,403] value="   "
    prelude[3]: Ident[403,406] value="and"
    prelude[4]: Whitespace[406,407] value=" "
    prelude[5]: SimpleBlock[407,444] value="("
      value[0]: Whitespace[408,411] value="   "
      value[1]: Ident[411,430] value="device-aspect-ratio"
      value[2]: Colon[430,431] value=":"
      value[3]: Whitespace[431,436] value="     "
      value[4]: Number[436,438] value=16 integer value[436,438]
      value[5]: Delim[438,439] value="/"
      value[6]: Number[439,440] value=9 integer value[439,440]
      value[7]: Whitespace[440,443] value="   "
    prelude[6]: Comma[444,445] value=","
    prelude[7]: Whitespace[445,448] value="   "
    prelude[8]: Ident[448,454] value="screen"
    prelude[9]: Whitespace[454,458] value="    "
    prelude[10]: Ident[458,461] value="and"
    prelude[11]: Whitespace[461,462] value=" "
    prelude[12]: SimpleBlock[462,491] value="("
      value[0]: Ident[463,482] value="device-aspect-ratio"
      value[1]: Colon[482,483] value=":"
      value[2]: Number[483,485] value=16 integer value[483,485]
      value[3]: Delim[485,486] value="/"
      value[4]: Number[486,488] value=10 integer value[486,488]
      value[5]: Whitespace[488,490] value="  "
    prelude[13]: Whitespace[491,492] value=" "
  rules[7]: AtRule[496,678] name="media" name[497,502] block[676,678]
    prelude[0]: Whitespace[502,505] value="   "
    prelude[1]: SimpleBlock[505,541] value="("
      value[0]: Whitespace[506,508] value="  "
      value[1]: Ident[508,538] value="-webkit-min-device-pixel-ratio"
      value[2]: Colon[538,539] value=":"
      value[3]: Number[539,540] value=2 integer value[539,540]
    prelude[2]: Comma[541,542] value=","
    prelude[3]: Whitespace[542,552] value="\n         "
    prelude[4]: SimpleBlock[552,592] value="("
      value[0]: Ident[553,580] value="min--moz-device-pixel-ratio"
      value[1]: Colon[580,581] value=":"
      value[2]: Whitespace[581,582] value=" "
      value[3]: Number[582,583] value=2 integer value[582,583]
      value[4]: Whitespace[583,591] value="        "
    prelude[5]: Comma[592,593] value=","
    prelude[6]: Whitespace[593,603] value="\n         "
    prelude[7]: SimpleBlock[603,636] value="("
      value[0]: Ident[604,618] value="min-resolution"
      value[1]: Colon[618,619] value=":"
      value[2]: Whitespace[619,630] value="           "
      value[3]: Dimension[630,635] name="dppx" value=2 integer name[631,635] value[630,631]
    prelude[8]: Comma[636,637] value=","
    prelude[9]: Whitespace[637,647] value="\n         "
    prelude[10]: SimpleBlock[647,676] value="("
      value[0]: Ident[648,662] value="min-resolution"
      value[1]: Colon[662,663] value=":"
      value[2]: Whitespace[663,664] value=" "
      value[3]: Dimension[664,670] name="dpi" value=192 integer name[667,670] value[664,667]
      value[4]: Whitespace[670,675] value="     "
```

## prints {"mode":"beautify"}: code

```
@media (    max-width:600px    ) {}
@media (   min-width:700px) and (     orientation:    landscape) {}
@media (min-width: 700px), handheld and (orientation: landscape) {}
@media not all and (   monochrome    ) {}
@media (   not     all    ) and (   monochrome        ) {}
@media (  not (   screen     and   (  color  )  )   ) , print and (  color ) {}
@media screen and (   device-aspect-ratio:     16/9   ), screen and (device-aspect-ratio:16/10  ) {}
@media (  -webkit-min-device-pixel-ratio:2), (min--moz-device-pixel-ratio: 2        ), (min-resolution:           2dppx), (min-resolution: 192dpi     ) {}
```

## prints {"mode":"copy"}: code

```
@media   (    max-width:600px    )      {}
@media   (   min-width:700px) and (     orientation:    landscape){}
@media (min-width: 700px), handheld and (orientation: landscape) {}
@media    not      all     and (   monochrome    ) {}
@media (   not     all    )    and     (   monochrome        ) {}
@media (  not (   screen     and   (  color  )  )   )  ,   print and   (  color ){}
@media    screen   and (   device-aspect-ratio:     16/9   ),   screen    and (device-aspect-ratio:16/10  ) {}

@media   (  -webkit-min-device-pixel-ratio:2),
         (min--moz-device-pixel-ratio: 2        ),
         (min-resolution:           2dppx),
         (min-resolution: 192dpi     ){}

```
