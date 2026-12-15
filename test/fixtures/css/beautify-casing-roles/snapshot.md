## prints {"mode":"beautify"}: code

```
a {
  animation:
    LINEAR 1s steps(2),
    1s linear MyAnimation,
    1s linear LINEAR,
    INFINITE 1s 2,
    1s infinite INFINITE;
  transition:
    opacity 1s ease,
    --MyProperty 2s allow-discrete;
  font: bold 400 12px BOLD;
  font: oblique 20deg 12px MyFont;
  font: 16px / normal serif;
  font: 16px Some SERIF;
  font: caption;
}
a:nth-child(2n + 01 of .OF#MyId):nth-child(odd of [title="OF"]):nth-child(2n of .Thing OF #Name):nth-child(999999999999999999999N) {
}
[I][a="I"][NS|Attr="BAR" I][a="bar" I] {
}
@supports (font-family: MyFont) and (color: red) and (--Theme: RED 1PX) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
a{font:700 400 12px BOLD;font:OBLIQUE 20deg 12px MyFont;font:16px/NORMAL SERIF;font:16px Some SERIF;font:CAPTION;transition:OPACITY 1s,--MyProperty 2s ALLOW-DISCRETE;animation:LINEAR 1s steps(2),1s LINEAR MyAnimation,1s linear LINEAR,INFINITE 1s 2,1s infinite INFINITE}@supports(FONT-FAMILY:MyFont) AND (COLOR:RED) AND (--Theme:RED 1px){a{color:red}}
```

## prints {"mode":"minify","source":"input.css"}: code

```
a{font:700 400 12px BOLD;font:OBLIQUE 20deg 12px MyFont;font:16px/NORMAL SERIF;font:16px Some SERIF;font:CAPTION;transition:OPACITY 1s,--MyProperty 2s ALLOW-DISCRETE;animation:LINEAR 1s steps(2),1s LINEAR MyAnimation,1s linear LINEAR,INFINITE 1s 2,1s infinite INFINITE}@supports(FONT-FAMILY:MyFont) AND (COLOR:RED) AND (--Theme:RED 1px){a{color:red}}
```

## prints {"mode":"copy"}: code

```
a {
  animation: LINEAR 1S STEPS(2), 1S LINEAR MyAnimation, 1s linear LINEAR, INFINITE 1s 2, 1s infinite INFINITE;
  transition: OPACITY 1S EASE, --MyProperty 2S ALLOW-DISCRETE;
  font: BOLD 400 12PX BOLD;
  font: OBLIQUE 20DEG 12PX MyFont;
  font: 16PX / NORMAL SERIF;
  font: 16PX Some SERIF;
  font: CAPTION;
}
a:NTH-CHILD(2N + 01 OF .OF#MyId):NTH-CHILD(ODD OF [title="OF"]):NTH-CHILD(2N OF .Thing OF #Name):NTH-CHILD(999999999999999999999N) {}
[I][a=I][NS|Attr=BAR I][a='bar'I] {}
@supports (FONT-FAMILY: MyFont) AND (COLOR: RED) AND (--Theme: RED 1PX) { a { COLOR: RED; } }

```

## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,15] colon[15,16] whitespace[16,17] ident[17,23] whitespace[23,24] dimension[24,26|24,25|25,26]integer whitespace[26,27] function[27,33|27,32] number[33,34]integer right-parenthesis[34,35] comma[35,36] whitespace[36,37] dimension[37,39|37,38|38,39]integer whitespace[39,40] ident[40,46] whitespace[46,47] ident[47,58] comma[58,59] whitespace[59,60] dimension[60,62|60,61|61,62]integer whitespace[62,63] ident[63,69] whitespace[69,70] ident[70,76] comma[76,77] whitespace[77,78] ident[78,86] whitespace[86,87] dimension[87,89|87,88|88,89]integer whitespace[89,90] number[90,91]integer comma[91,92] whitespace[92,93] dimension[93,95|93,94|94,95]integer whitespace[95,96] ident[96,104] whitespace[104,105] ident[105,113] semicolon[113,114] whitespace[114,117] ident[117,127] colon[127,128] whitespace[128,129] ident[129,136] whitespace[136,137] dimension[137,139|137,138|138,139]integer whitespace[139,140] ident[140,144] comma[144,145] whitespace[145,146] ident[146,158] whitespace[158,159] dimension[159,161|159,160|160,161]integer whitespace[161,162] ident[162,176] semicolon[176,177] whitespace[177,180] ident[180,184] colon[184,185] whitespace[185,186] ident[186,190] whitespace[190,191] number[191,194]integer whitespace[194,195] dimension[195,199|195,197|197,199]integer whitespace[199,200] ident[200,204] semicolon[204,205] whitespace[205,208] ident[208,212] colon[212,213] whitespace[213,214] ident[214,221] whitespace[221,222] dimension[222,227|222,224|224,227]integer whitespace[227,228] dimension[228,232|228,230|230,232]integer whitespace[232,233] ident[233,239] semicolon[239,240] whitespace[240,243] ident[243,247] colon[247,248] whitespace[248,249] dimension[249,253|249,251|251,253]integer whitespace[253,254] delim[254,255] whitespace[255,256] ident[256,262] whitespace[262,263] ident[263,268] semicolon[268,269] whitespace[269,272] ident[272,276] colon[276,277] whitespace[277,278] dimension[278,282|278,280|280,282]integer whitespace[282,283] ident[283,287] whitespace[287,288] ident[288,293] semicolon[293,294] whitespace[294,297] ident[297,301] colon[301,302] whitespace[302,303] ident[303,310] semicolon[310,311] whitespace[311,312] right-curly-bracket[312,313] whitespace[313,314] ident[314,315] colon[315,316] function[316,326|316,325] dimension[326,328|326,327|327,328]integer whitespace[328,329] delim[329,330] whitespace[330,331] number[331,333]integer whitespace[333,334] ident[334,336] whitespace[336,337] delim[337,338] ident[338,340] hash[340,345|341,345]# right-parenthesis[345,346] colon[346,347] function[347,357|347,356] ident[357,360] whitespace[360,361] ident[361,363] whitespace[363,364] left-square-bracket[364,365] ident[365,370] delim[370,371] string[371,375|372,374] right-square-bracket[375,376] right-parenthesis[376,377] colon[377,378] function[378,388|378,387] dimension[388,390|388,389|389,390]integer whitespace[390,391] ident[391,393] whitespace[393,394] delim[394,395] ident[395,400] whitespace[400,401] ident[401,403] whitespace[403,404] hash[404,409|405,409]# right-parenthesis[409,410] colon[410,411] function[411,421|411,420] dimension[421,443|421,442|442,443]integer right-parenthesis[443,444] whitespace[444,445] left-curly-bracket[445,446] right-curly-bracket[446,447] whitespace[447,448] left-square-bracket[448,449] ident[449,450] right-square-bracket[450,451] left-square-bracket[451,452] ident[452,453] delim[453,454] ident[454,455] right-square-bracket[455,456] left-square-bracket[456,457] ident[457,459] delim[459,460] ident[460,464] delim[464,465] ident[465,468] whitespace[468,469] ident[469,470] right-square-bracket[470,471] left-square-bracket[471,472] ident[472,473] delim[473,474] string[474,479|475,478] ident[479,480] right-square-bracket[480,481] whitespace[481,482] left-curly-bracket[482,483] right-curly-bracket[483,484] whitespace[484,485] at-keyword[485,494|486,494] whitespace[494,495] left-parenthesis[495,496] ident[496,507] colon[507,508] whitespace[508,509] ident[509,515] right-parenthesis[515,516] whitespace[516,517] ident[517,520] whitespace[520,521] left-parenthesis[521,522] ident[522,527] colon[527,528] whitespace[528,529] ident[529,532] right-parenthesis[532,533] whitespace[533,534] ident[534,537] whitespace[537,538] left-parenthesis[538,539] ident[539,546] colon[546,547] whitespace[547,548] ident[548,551] whitespace[551,552] dimension[552,555|552,553|553,555]integer right-parenthesis[555,556] whitespace[556,557] left-curly-bracket[557,558] whitespace[558,559] ident[559,560] whitespace[560,561] left-curly-bracket[561,562] whitespace[562,563] ident[563,568] colon[568,569] whitespace[569,570] ident[570,573] semicolon[573,574] whitespace[574,575] right-curly-bracket[575,576] whitespace[576,577] right-curly-bracket[577,578] whitespace[578,579] end=579
```

## parses: tree

```
Stylesheet[0,579]
  rules[0]: QualifiedRule[0,313] block[2,313]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[6,113] name="animation" name[6,15] value[17,113]
      value[0]: Ident[17,23] value="LINEAR"
      value[1]: Whitespace[23,24] value=" "
      value[2]: Dimension[24,26] name="S" value=1 integer name[25,26] value[24,25]
      value[3]: Whitespace[26,27] value=" "
      value[4]: Function[27,35] name="STEPS" name[27,32]
        value: Number[33,34] value=2 integer value[33,34]
      value[5]: Comma[35,36] value=","
      value[6]: Whitespace[36,37] value=" "
      value[7]: Dimension[37,39] name="S" value=1 integer name[38,39] value[37,38]
      value[8]: Whitespace[39,40] value=" "
      value[9]: Ident[40,46] value="LINEAR"
      value[10]: Whitespace[46,47] value=" "
      value[11]: Ident[47,58] value="MyAnimation"
      value[12]: Comma[58,59] value=","
      value[13]: Whitespace[59,60] value=" "
      value[14]: Dimension[60,62] name="s" value=1 integer name[61,62] value[60,61]
      value[15]: Whitespace[62,63] value=" "
      value[16]: Ident[63,69] value="linear"
      value[17]: Whitespace[69,70] value=" "
      value[18]: Ident[70,76] value="LINEAR"
      value[19]: Comma[76,77] value=","
      value[20]: Whitespace[77,78] value=" "
      value[21]: Ident[78,86] value="INFINITE"
      value[22]: Whitespace[86,87] value=" "
      value[23]: Dimension[87,89] name="s" value=1 integer name[88,89] value[87,88]
      value[24]: Whitespace[89,90] value=" "
      value[25]: Number[90,91] value=2 integer value[90,91]
      value[26]: Comma[91,92] value=","
      value[27]: Whitespace[92,93] value=" "
      value[28]: Dimension[93,95] name="s" value=1 integer name[94,95] value[93,94]
      value[29]: Whitespace[95,96] value=" "
      value[30]: Ident[96,104] value="infinite"
      value[31]: Whitespace[104,105] value=" "
      value[32]: Ident[105,113] value="INFINITE"
    declarations[1]: Declaration[117,176] name="transition" name[117,127] value[129,176]
      value[0]: Ident[129,136] value="OPACITY"
      value[1]: Whitespace[136,137] value=" "
      value[2]: Dimension[137,139] name="S" value=1 integer name[138,139] value[137,138]
      value[3]: Whitespace[139,140] value=" "
      value[4]: Ident[140,144] value="EASE"
      value[5]: Comma[144,145] value=","
      value[6]: Whitespace[145,146] value=" "
      value[7]: Ident[146,158] value="--MyProperty"
      value[8]: Whitespace[158,159] value=" "
      value[9]: Dimension[159,161] name="S" value=2 integer name[160,161] value[159,160]
      value[10]: Whitespace[161,162] value=" "
      value[11]: Ident[162,176] value="ALLOW-DISCRETE"
    declarations[2]: Declaration[180,204] name="font" name[180,184] value[186,204]
      value[0]: Ident[186,190] value="BOLD"
      value[1]: Whitespace[190,191] value=" "
      value[2]: Number[191,194] value=400 integer value[191,194]
      value[3]: Whitespace[194,195] value=" "
      value[4]: Dimension[195,199] name="PX" value=12 integer name[197,199] value[195,197]
      value[5]: Whitespace[199,200] value=" "
      value[6]: Ident[200,204] value="BOLD"
    declarations[3]: Declaration[208,239] name="font" name[208,212] value[214,239]
      value[0]: Ident[214,221] value="OBLIQUE"
      value[1]: Whitespace[221,222] value=" "
      value[2]: Dimension[222,227] name="DEG" value=20 integer name[224,227] value[222,224]
      value[3]: Whitespace[227,228] value=" "
      value[4]: Dimension[228,232] name="PX" value=12 integer name[230,232] value[228,230]
      value[5]: Whitespace[232,233] value=" "
      value[6]: Ident[233,239] value="MyFont"
    declarations[4]: Declaration[243,268] name="font" name[243,247] value[249,268]
      value[0]: Dimension[249,253] name="PX" value=16 integer name[251,253] value[249,251]
      value[1]: Whitespace[253,254] value=" "
      value[2]: Delim[254,255] value="/"
      value[3]: Whitespace[255,256] value=" "
      value[4]: Ident[256,262] value="NORMAL"
      value[5]: Whitespace[262,263] value=" "
      value[6]: Ident[263,268] value="SERIF"
    declarations[5]: Declaration[272,293] name="font" name[272,276] value[278,293]
      value[0]: Dimension[278,282] name="PX" value=16 integer name[280,282] value[278,280]
      value[1]: Whitespace[282,283] value=" "
      value[2]: Ident[283,287] value="Some"
      value[3]: Whitespace[287,288] value=" "
      value[4]: Ident[288,293] value="SERIF"
    declarations[6]: Declaration[297,310] name="font" name[297,301] value[303,310]
      value: Ident[303,310] value="CAPTION"
  rules[1]: QualifiedRule[314,447] block[445,447]
    prelude[0]: Ident[314,315] value="a"
    prelude[1]: Colon[315,316] value=":"
    prelude[2]: Function[316,346] name="NTH-CHILD" name[316,325]
      value[0]: Dimension[326,328] name="N" value=2 integer name[327,328] value[326,327]
      value[1]: Whitespace[328,329] value=" "
      value[2]: Delim[329,330] value="+"
      value[3]: Whitespace[330,331] value=" "
      value[4]: Number[331,333] value=1 integer value[331,333]
      value[5]: Whitespace[333,334] value=" "
      value[6]: Ident[334,336] value="OF"
      value[7]: Whitespace[336,337] value=" "
      value[8]: Delim[337,338] value="."
      value[9]: Ident[338,340] value="OF"
      value[10]: Hash[340,345] value="MyId" id name[341,345]
    prelude[3]: Colon[346,347] value=":"
    prelude[4]: Function[347,377] name="NTH-CHILD" name[347,356]
      value[0]: Ident[357,360] value="ODD"
      value[1]: Whitespace[360,361] value=" "
      value[2]: Ident[361,363] value="OF"
      value[3]: Whitespace[363,364] value=" "
      value[4]: SimpleBlock[364,376] value="["
        value[0]: Ident[365,370] value="title"
        value[1]: Delim[370,371] value="="
        value[2]: String[371,375] value="OF" value[372,374]
    prelude[5]: Colon[377,378] value=":"
    prelude[6]: Function[378,410] name="NTH-CHILD" name[378,387]
      value[0]: Dimension[388,390] name="N" value=2 integer name[389,390] value[388,389]
      value[1]: Whitespace[390,391] value=" "
      value[2]: Ident[391,393] value="OF"
      value[3]: Whitespace[393,394] value=" "
      value[4]: Delim[394,395] value="."
      value[5]: Ident[395,400] value="Thing"
      value[6]: Whitespace[400,401] value=" "
      value[7]: Ident[401,403] value="OF"
      value[8]: Whitespace[403,404] value=" "
      value[9]: Hash[404,409] value="Name" id name[405,409]
    prelude[7]: Colon[410,411] value=":"
    prelude[8]: Function[411,444] name="NTH-CHILD" name[411,420]
      value: Dimension[421,443] name="N" value=1e+21 integer name[442,443] value[421,442]
    prelude[9]: Whitespace[444,445] value=" "
  rules[2]: QualifiedRule[448,484] block[482,484]
    prelude[0]: SimpleBlock[448,451] value="["
      value: Ident[449,450] value="I"
    prelude[1]: SimpleBlock[451,456] value="["
      value[0]: Ident[452,453] value="a"
      value[1]: Delim[453,454] value="="
      value[2]: Ident[454,455] value="I"
    prelude[2]: SimpleBlock[456,471] value="["
      value[0]: Ident[457,459] value="NS"
      value[1]: Delim[459,460] value="|"
      value[2]: Ident[460,464] value="Attr"
      value[3]: Delim[464,465] value="="
      value[4]: Ident[465,468] value="BAR"
      value[5]: Whitespace[468,469] value=" "
      value[6]: Ident[469,470] value="I"
    prelude[3]: SimpleBlock[471,481] value="["
      value[0]: Ident[472,473] value="a"
      value[1]: Delim[473,474] value="="
      value[2]: String[474,479] value="bar" value[475,478]
      value[3]: Ident[479,480] value="I"
    prelude[4]: Whitespace[481,482] value=" "
  rules[3]: AtRule[485,578] name="supports" name[486,494] block[557,578]
    prelude[0]: Whitespace[494,495] value=" "
    prelude[1]: SimpleBlock[495,516] value="("
      value[0]: Ident[496,507] value="FONT-FAMILY"
      value[1]: Colon[507,508] value=":"
      value[2]: Whitespace[508,509] value=" "
      value[3]: Ident[509,515] value="MyFont"
    prelude[2]: Whitespace[516,517] value=" "
    prelude[3]: Ident[517,520] value="AND"
    prelude[4]: Whitespace[520,521] value=" "
    prelude[5]: SimpleBlock[521,533] value="("
      value[0]: Ident[522,527] value="COLOR"
      value[1]: Colon[527,528] value=":"
      value[2]: Whitespace[528,529] value=" "
      value[3]: Ident[529,532] value="RED"
    prelude[6]: Whitespace[533,534] value=" "
    prelude[7]: Ident[534,537] value="AND"
    prelude[8]: Whitespace[537,538] value=" "
    prelude[9]: SimpleBlock[538,556] value="("
      value[0]: Ident[539,546] value="--Theme"
      value[1]: Colon[546,547] value=":"
      value[2]: Whitespace[547,548] value=" "
      value[3]: Ident[548,551] value="RED"
      value[4]: Whitespace[551,552] value=" "
      value[5]: Dimension[552,555] name="PX" value=1 integer name[553,555] value[552,553]
    prelude[10]: Whitespace[556,557] value=" "
    rules: QualifiedRule[559,576] block[561,576]
      prelude[0]: Ident[559,560] value="a"
      prelude[1]: Whitespace[560,561] value=" "
      declarations: Declaration[563,573] name="COLOR" name[563,568] value[570,573]
        value: Ident[570,573] value="RED"
```
