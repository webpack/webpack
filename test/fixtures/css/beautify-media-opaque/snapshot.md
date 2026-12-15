## prints {"mode":"beautify"}: code

```
@media (future-feature : tokenstream(RED, BLUE)) and (future syntax) {
  a {
    color: red;
  }
}
@media (--MyQuery) and (min-width /* keep */: 30em) {
  b {
    color: blue;
  }
}
@media screen and/**/(min-width: 30em), print /* keep */ and (color) {
  c {
    display: block;
  }
}
@container Card (width: 30em) and style(--Theme : RED  1PX) {
  d {
    color: red;
  }
}
@supports (color: red) and (--Theme: RED  1PX) {
  e {
    color: blue;
  }
}
@media (min-width: future(1PX)),
  (min-width: "literal"),
  (min-width:),
  (min-width:1px 2px) {
  f {
    color: red;
  }
}
@media (/* keep */), (--MyQuery /* keep */) {
  g {
    color: red;
  }
}
@media;
@media , print;
@custom-media --Empty;

```

## prints {"mode":"minify"}: code

```
@media (future-feature:tokenstream(RED,BLUE)) and (future syntax){a{color:red}}@media (--MyQuery) and (width>=30em){b{color:blue}}@media screen and/**/(width>=30em),print and (color){c{display:block}}@container Card (width:30em) and style( --Theme : RED  1PX ){d{color:red}}@supports(color:RED) and (--Theme:RED 1px){e{color:blue}}@media (width>=future(1px)),(width>="literal"),(min-width:),(width>=1px 2px){f{color:red}}@media (),(--MyQuery){g{color:red}}@media;@media,print;@custom-media --Empty;
```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
@media (future-feature : tokenstream(RED, BLUE)) and (future syntax) {
    a {
        color: red;
    }
}
@media (--MyQuery) and (min-width /* keep */: 30em) {
    b {
        color: blue;
    }
}
@media screen and/**/(min-width: 30em),
    print /* keep */ and (color) {
    c {
        display: block;
    }
}
@container Card (width: 30em) and style(--Theme : RED  1PX) {
    d {
        color: red;
    }
}
@supports (color: red) and
    (--Theme: RED  1PX) {
    e {
        color: blue;
    }
}
@media (min-width: future(1PX)),
    (min-width: "literal"),
    (min-width:),
    (min-width:1px 2px) {
    f {
        color: red;
    }
}
@media (/* keep */),
    (--MyQuery /* keep */) {
    g {
        color: red;
    }
}
@media;
@media , print;
@custom-media --Empty;

```

## prints {"mode":"beautify","transforms":{"foldCase":false},"source":"input.css"}: code

```
@media (future-feature : TokenStream(RED, BLUE)) and (future syntax) {
  a {
    color: red;
  }
}
@media (--MyQuery) and (min-width /* keep */: 30em) {
  b {
    color: blue;
  }
}
@media screen and/**/(min-width: 30em), print /* keep */ and (color) {
  c {
    display: block;
  }
}
@container Card (width: 30em) and style(--Theme : RED  1PX) {
  d {
    color: red;
  }
}
@supports (color: RED) and (--Theme: RED  1PX) {
  e {
    color: blue;
  }
}
@media (min-width: future(1PX)),
  (min-width: "literal"),
  (min-width:),
  (min-width:1px 2px) {
  f {
    color: red;
  }
}
@media (/* keep */), (--MyQuery /* keep */) {
  g {
    color: red;
  }
}
@media;
@media , print;
@custom-media --Empty;

```

## prints {"mode":"minify","source":"input.css"}: code

```
@media (future-feature:tokenstream(RED,BLUE)) and (future syntax){a{color:red}}@media (--MyQuery) and (width>=30em){b{color:blue}}@media screen and/**/(width>=30em),print and (color){c{display:block}}@container Card (width:30em) and style( --Theme : RED  1PX ){d{color:red}}@supports(color:RED) and (--Theme:RED 1px){e{color:blue}}@media (width>=future(1px)),(width>="literal"),(min-width:),(width>=1px 2px){f{color:red}}@media (),(--MyQuery){g{color:red}}@media;@media,print;@custom-media --Empty;
```

## prints {"mode":"copy"}: code

```
@media (future-feature : TokenStream(RED, BLUE)) and (future syntax) { a { color:red; } }
@media (--MyQuery) and (min-width /* keep */ : 30em) { b { color:blue; } }
@media screen and/**/(min-width:30em), print /* keep */ and (color) { c { display:block; } }
@container Card (  width  :  30em  ) and style( --Theme : RED  1PX ) { d { color:red; } }
@supports ( color : RED ) and (--Theme: RED  1PX) { e { color:blue; } }
@media (min-width: future(1PX)), (min-width: "literal"), (min-width:), (min-width:1px 2px) { f { color:red; } }
@media (/* keep */), (--MyQuery /* keep */) { g { color:red; } }
@media;
@media , print;
@custom-media --Empty;

```

## prints {"mode":"beautify","printWidth":120,"source":"input.css"}: code

```
@media (future-feature : tokenstream(RED, BLUE)) and (future syntax) {
  a {
    color: red;
  }
}
@media (--MyQuery) and (min-width /* keep */: 30em) {
  b {
    color: blue;
  }
}
@media screen and/**/(min-width: 30em), print /* keep */ and (color) {
  c {
    display: block;
  }
}
@container Card (width: 30em) and style(--Theme : RED  1PX) {
  d {
    color: red;
  }
}
@supports (color: red) and (--Theme: RED  1PX) {
  e {
    color: blue;
  }
}
@media (min-width: future(1PX)), (min-width: "literal"), (min-width:), (min-width:1px 2px) {
  f {
    color: red;
  }
}
@media (/* keep */), (--MyQuery /* keep */) {
  g {
    color: red;
  }
}
@media;
@media , print;
@custom-media --Empty;

```

## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,22] whitespace[22,23] colon[23,24] whitespace[24,25] function[25,37|25,36] ident[37,40] comma[40,41] whitespace[41,42] ident[42,46] right-parenthesis[46,47] right-parenthesis[47,48] whitespace[48,49] ident[49,52] whitespace[52,53] left-parenthesis[53,54] ident[54,60] whitespace[60,61] ident[61,67] right-parenthesis[67,68] whitespace[68,69] left-curly-bracket[69,70] whitespace[70,71] ident[71,72] whitespace[72,73] left-curly-bracket[73,74] whitespace[74,75] ident[75,80] colon[80,81] ident[81,84] semicolon[84,85] whitespace[85,86] right-curly-bracket[86,87] whitespace[87,88] right-curly-bracket[88,89] whitespace[89,90] at-keyword[90,96|91,96] whitespace[96,97] left-parenthesis[97,98] ident[98,107] right-parenthesis[107,108] whitespace[108,109] ident[109,112] whitespace[112,113] left-parenthesis[113,114] ident[114,123] whitespace[123,124] comment[124,134|126,132|124,126]/* whitespace[134,135] colon[135,136] whitespace[136,137] dimension[137,141|137,139|139,141]integer right-parenthesis[141,142] whitespace[142,143] left-curly-bracket[143,144] whitespace[144,145] ident[145,146] whitespace[146,147] left-curly-bracket[147,148] whitespace[148,149] ident[149,154] colon[154,155] ident[155,159] semicolon[159,160] whitespace[160,161] right-curly-bracket[161,162] whitespace[162,163] right-curly-bracket[163,164] whitespace[164,165] at-keyword[165,171|166,171] whitespace[171,172] ident[172,178] whitespace[178,179] ident[179,182] comment[182,186|184,184|182,184]/* left-parenthesis[186,187] ident[187,196] colon[196,197] dimension[197,201|197,199|199,201]integer right-parenthesis[201,202] comma[202,203] whitespace[203,204] ident[204,209] whitespace[209,210] comment[210,220|212,218|210,212]/* whitespace[220,221] ident[221,224] whitespace[224,225] left-parenthesis[225,226] ident[226,231] right-parenthesis[231,232] whitespace[232,233] left-curly-bracket[233,234] whitespace[234,235] ident[235,236] whitespace[236,237] left-curly-bracket[237,238] whitespace[238,239] ident[239,246] colon[246,247] ident[247,252] semicolon[252,253] whitespace[253,254] right-curly-bracket[254,255] whitespace[255,256] right-curly-bracket[256,257] whitespace[257,258] at-keyword[258,268|259,268] whitespace[268,269] ident[269,273] whitespace[273,274] left-parenthesis[274,275] whitespace[275,277] ident[277,282] whitespace[282,284] colon[284,285] whitespace[285,287] dimension[287,291|287,289|289,291]integer whitespace[291,293] right-parenthesis[293,294] whitespace[294,295] ident[295,298] whitespace[298,299] function[299,305|299,304] whitespace[305,306] ident[306,313] whitespace[313,314] colon[314,315] whitespace[315,316] ident[316,319] whitespace[319,321] dimension[321,324|321,322|322,324]integer whitespace[324,325] right-parenthesis[325,326] whitespace[326,327] left-curly-bracket[327,328] whitespace[328,329] ident[329,330] whitespace[330,331] left-curly-bracket[331,332] whitespace[332,333] ident[333,338] colon[338,339] ident[339,342] semicolon[342,343] whitespace[343,344] right-curly-bracket[344,345] whitespace[345,346] right-curly-bracket[346,347] whitespace[347,348] at-keyword[348,357|349,357] whitespace[357,358] left-parenthesis[358,359] whitespace[359,360] ident[360,365] whitespace[365,366] colon[366,367] whitespace[367,368] ident[368,371] whitespace[371,372] right-parenthesis[372,373] whitespace[373,374] ident[374,377] whitespace[377,378] left-parenthesis[378,379] ident[379,386] colon[386,387] whitespace[387,388] ident[388,391] whitespace[391,393] dimension[393,396|393,394|394,396]integer right-parenthesis[396,397] whitespace[397,398] left-curly-bracket[398,399] whitespace[399,400] ident[400,401] whitespace[401,402] left-curly-bracket[402,403] whitespace[403,404] ident[404,409] colon[409,410] ident[410,414] semicolon[414,415] whitespace[415,416] right-curly-bracket[416,417] whitespace[417,418] right-curly-bracket[418,419] whitespace[419,420] at-keyword[420,426|421,426] whitespace[426,427] left-parenthesis[427,428] ident[428,437] colon[437,438] whitespace[438,439] function[439,446|439,445] dimension[446,449|446,447|447,449]integer right-parenthesis[449,450] right-parenthesis[450,451] comma[451,452] whitespace[452,453] left-parenthesis[453,454] ident[454,463] colon[463,464] whitespace[464,465] string[465,474|466,473] right-parenthesis[474,475] comma[475,476] whitespace[476,477] left-parenthesis[477,478] ident[478,487] colon[487,488] right-parenthesis[488,489] comma[489,490] whitespace[490,491] left-parenthesis[491,492] ident[492,501] colon[501,502] dimension[502,505|502,503|503,505]integer whitespace[505,506] dimension[506,509|506,507|507,509]integer right-parenthesis[509,510] whitespace[510,511] left-curly-bracket[511,512] whitespace[512,513] ident[513,514] whitespace[514,515] left-curly-bracket[515,516] whitespace[516,517] ident[517,522] colon[522,523] ident[523,526] semicolon[526,527] whitespace[527,528] right-curly-bracket[528,529] whitespace[529,530] right-curly-bracket[530,531] whitespace[531,532] at-keyword[532,538|533,538] whitespace[538,539] left-parenthesis[539,540] comment[540,550|542,548|540,542]/* right-parenthesis[550,551] comma[551,552] whitespace[552,553] left-parenthesis[553,554] ident[554,563] whitespace[563,564] comment[564,574|566,572|564,566]/* right-parenthesis[574,575] whitespace[575,576] left-curly-bracket[576,577] whitespace[577,578] ident[578,579] whitespace[579,580] left-curly-bracket[580,581] whitespace[581,582] ident[582,587] colon[587,588] ident[588,591] semicolon[591,592] whitespace[592,593] right-curly-bracket[593,594] whitespace[594,595] right-curly-bracket[595,596] whitespace[596,597] at-keyword[597,603|598,603] semicolon[603,604] whitespace[604,605] at-keyword[605,611|606,611] whitespace[611,612] comma[612,613] whitespace[613,614] ident[614,619] semicolon[619,620] whitespace[620,621] at-keyword[621,634|622,634] whitespace[634,635] ident[635,642] semicolon[642,643] whitespace[643,644] end=644
```

## parses: tree

```
Stylesheet[0,644]
  rules[0]: AtRule[0,89] name="media" name[1,6] block[69,89]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,48] value="("
      value[0]: Ident[8,22] value="future-feature"
      value[1]: Whitespace[22,23] value=" "
      value[2]: Colon[23,24] value=":"
      value[3]: Whitespace[24,25] value=" "
      value[4]: Function[25,47] name="TokenStream" name[25,36]
        value[0]: Ident[37,40] value="RED"
        value[1]: Comma[40,41] value=","
        value[2]: Whitespace[41,42] value=" "
        value[3]: Ident[42,46] value="BLUE"
    prelude[2]: Whitespace[48,49] value=" "
    prelude[3]: Ident[49,52] value="and"
    prelude[4]: Whitespace[52,53] value=" "
    prelude[5]: SimpleBlock[53,68] value="("
      value[0]: Ident[54,60] value="future"
      value[1]: Whitespace[60,61] value=" "
      value[2]: Ident[61,67] value="syntax"
    prelude[6]: Whitespace[68,69] value=" "
    rules: QualifiedRule[71,87] block[73,87]
      prelude[0]: Ident[71,72] value="a"
      prelude[1]: Whitespace[72,73] value=" "
      declarations: Declaration[75,84] name="color" name[75,80] value[81,84]
        value: Ident[81,84] value="red"
  rules[1]: AtRule[90,164] name="media" name[91,96] block[143,164]
    prelude[0]: Whitespace[96,97] value=" "
    prelude[1]: SimpleBlock[97,108] value="("
      value: Ident[98,107] value="--MyQuery"
    prelude[2]: Whitespace[108,109] value=" "
    prelude[3]: Ident[109,112] value="and"
    prelude[4]: Whitespace[112,113] value=" "
    prelude[5]: SimpleBlock[113,142] value="("
      value[0]: Ident[114,123] value="min-width"
      value[1]: Whitespace[123,124] value=" "
      value[2]: Whitespace[134,135] value=" "
      value[3]: Colon[135,136] value=":"
      value[4]: Whitespace[136,137] value=" "
      value[5]: Dimension[137,141] name="em" value=30 integer name[139,141] value[137,139]
    prelude[6]: Whitespace[142,143] value=" "
    rules: QualifiedRule[145,162] block[147,162]
      prelude[0]: Ident[145,146] value="b"
      prelude[1]: Whitespace[146,147] value=" "
      declarations: Declaration[149,159] name="color" name[149,154] value[155,159]
        value: Ident[155,159] value="blue"
  rules[2]: AtRule[165,257] name="media" name[166,171] block[233,257]
    prelude[0]: Whitespace[171,172] value=" "
    prelude[1]: Ident[172,178] value="screen"
    prelude[2]: Whitespace[178,179] value=" "
    prelude[3]: Ident[179,182] value="and"
    prelude[4]: SimpleBlock[186,202] value="("
      value[0]: Ident[187,196] value="min-width"
      value[1]: Colon[196,197] value=":"
      value[2]: Dimension[197,201] name="em" value=30 integer name[199,201] value[197,199]
    prelude[5]: Comma[202,203] value=","
    prelude[6]: Whitespace[203,204] value=" "
    prelude[7]: Ident[204,209] value="print"
    prelude[8]: Whitespace[209,210] value=" "
    prelude[9]: Whitespace[220,221] value=" "
    prelude[10]: Ident[221,224] value="and"
    prelude[11]: Whitespace[224,225] value=" "
    prelude[12]: SimpleBlock[225,232] value="("
      value: Ident[226,231] value="color"
    prelude[13]: Whitespace[232,233] value=" "
    rules: QualifiedRule[235,255] block[237,255]
      prelude[0]: Ident[235,236] value="c"
      prelude[1]: Whitespace[236,237] value=" "
      declarations: Declaration[239,252] name="display" name[239,246] value[247,252]
        value: Ident[247,252] value="block"
  rules[3]: AtRule[258,347] name="container" name[259,268] block[327,347]
    prelude[0]: Whitespace[268,269] value=" "
    prelude[1]: Ident[269,273] value="Card"
    prelude[2]: Whitespace[273,274] value=" "
    prelude[3]: SimpleBlock[274,294] value="("
      value[0]: Whitespace[275,277] value="  "
      value[1]: Ident[277,282] value="width"
      value[2]: Whitespace[282,284] value="  "
      value[3]: Colon[284,285] value=":"
      value[4]: Whitespace[285,287] value="  "
      value[5]: Dimension[287,291] name="em" value=30 integer name[289,291] value[287,289]
      value[6]: Whitespace[291,293] value="  "
    prelude[4]: Whitespace[294,295] value=" "
    prelude[5]: Ident[295,298] value="and"
    prelude[6]: Whitespace[298,299] value=" "
    prelude[7]: Function[299,326] name="style" name[299,304]
      value[0]: Whitespace[305,306] value=" "
      value[1]: Ident[306,313] value="--Theme"
      value[2]: Whitespace[313,314] value=" "
      value[3]: Colon[314,315] value=":"
      value[4]: Whitespace[315,316] value=" "
      value[5]: Ident[316,319] value="RED"
      value[6]: Whitespace[319,321] value="  "
      value[7]: Dimension[321,324] name="PX" value=1 integer name[322,324] value[321,322]
      value[8]: Whitespace[324,325] value=" "
    prelude[8]: Whitespace[326,327] value=" "
    rules: QualifiedRule[329,345] block[331,345]
      prelude[0]: Ident[329,330] value="d"
      prelude[1]: Whitespace[330,331] value=" "
      declarations: Declaration[333,342] name="color" name[333,338] value[339,342]
        value: Ident[339,342] value="red"
  rules[4]: AtRule[348,419] name="supports" name[349,357] block[398,419]
    prelude[0]: Whitespace[357,358] value=" "
    prelude[1]: SimpleBlock[358,373] value="("
      value[0]: Whitespace[359,360] value=" "
      value[1]: Ident[360,365] value="color"
      value[2]: Whitespace[365,366] value=" "
      value[3]: Colon[366,367] value=":"
      value[4]: Whitespace[367,368] value=" "
      value[5]: Ident[368,371] value="RED"
      value[6]: Whitespace[371,372] value=" "
    prelude[2]: Whitespace[373,374] value=" "
    prelude[3]: Ident[374,377] value="and"
    prelude[4]: Whitespace[377,378] value=" "
    prelude[5]: SimpleBlock[378,397] value="("
      value[0]: Ident[379,386] value="--Theme"
      value[1]: Colon[386,387] value=":"
      value[2]: Whitespace[387,388] value=" "
      value[3]: Ident[388,391] value="RED"
      value[4]: Whitespace[391,393] value="  "
      value[5]: Dimension[393,396] name="PX" value=1 integer name[394,396] value[393,394]
    prelude[6]: Whitespace[397,398] value=" "
    rules: QualifiedRule[400,417] block[402,417]
      prelude[0]: Ident[400,401] value="e"
      prelude[1]: Whitespace[401,402] value=" "
      declarations: Declaration[404,414] name="color" name[404,409] value[410,414]
        value: Ident[410,414] value="blue"
  rules[5]: AtRule[420,531] name="media" name[421,426] block[511,531]
    prelude[0]: Whitespace[426,427] value=" "
    prelude[1]: SimpleBlock[427,451] value="("
      value[0]: Ident[428,437] value="min-width"
      value[1]: Colon[437,438] value=":"
      value[2]: Whitespace[438,439] value=" "
      value[3]: Function[439,450] name="future" name[439,445]
        value: Dimension[446,449] name="PX" value=1 integer name[447,449] value[446,447]
    prelude[2]: Comma[451,452] value=","
    prelude[3]: Whitespace[452,453] value=" "
    prelude[4]: SimpleBlock[453,475] value="("
      value[0]: Ident[454,463] value="min-width"
      value[1]: Colon[463,464] value=":"
      value[2]: Whitespace[464,465] value=" "
      value[3]: String[465,474] value="literal" value[466,473]
    prelude[5]: Comma[475,476] value=","
    prelude[6]: Whitespace[476,477] value=" "
    prelude[7]: SimpleBlock[477,489] value="("
      value[0]: Ident[478,487] value="min-width"
      value[1]: Colon[487,488] value=":"
    prelude[8]: Comma[489,490] value=","
    prelude[9]: Whitespace[490,491] value=" "
    prelude[10]: SimpleBlock[491,510] value="("
      value[0]: Ident[492,501] value="min-width"
      value[1]: Colon[501,502] value=":"
      value[2]: Dimension[502,505] name="px" value=1 integer name[503,505] value[502,503]
      value[3]: Whitespace[505,506] value=" "
      value[4]: Dimension[506,509] name="px" value=2 integer name[507,509] value[506,507]
    prelude[11]: Whitespace[510,511] value=" "
    rules: QualifiedRule[513,529] block[515,529]
      prelude[0]: Ident[513,514] value="f"
      prelude[1]: Whitespace[514,515] value=" "
      declarations: Declaration[517,526] name="color" name[517,522] value[523,526]
        value: Ident[523,526] value="red"
  rules[6]: AtRule[532,596] name="media" name[533,538] block[576,596]
    prelude[0]: Whitespace[538,539] value=" "
    prelude[1]: SimpleBlock[539,551] value="("
    prelude[2]: Comma[551,552] value=","
    prelude[3]: Whitespace[552,553] value=" "
    prelude[4]: SimpleBlock[553,575] value="("
      value[0]: Ident[554,563] value="--MyQuery"
      value[1]: Whitespace[563,564] value=" "
    prelude[5]: Whitespace[575,576] value=" "
    rules: QualifiedRule[578,594] block[580,594]
      prelude[0]: Ident[578,579] value="g"
      prelude[1]: Whitespace[579,580] value=" "
      declarations: Declaration[582,591] name="color" name[582,587] value[588,591]
        value: Ident[588,591] value="red"
  rules[7]: AtRule[597,603] name="media" name[598,603]
  rules[8]: AtRule[605,619] name="media" name[606,611]
    prelude[0]: Whitespace[611,612] value=" "
    prelude[1]: Comma[612,613] value=","
    prelude[2]: Whitespace[613,614] value=" "
    prelude[3]: Ident[614,619] value="print"
  rules[9]: AtRule[621,642] name="custom-media" name[622,634]
    prelude[0]: Whitespace[634,635] value=" "
    prelude[1]: Ident[635,642] value="--Empty"
```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
@media (future-feature : tokenstream(RED, BLUE)) and (future syntax) {
  a {
    color: red;
  }
}
@media (--MyQuery) and (min-width /* keep */: 30em) {
  b {
    color: blue;
  }
}
@media screen and/**/(min-width: 30em),
  print /* keep */ and (color) {
  c {
    display: block;
  }
}
@container Card (width: 30em) and style(--Theme : RED  1PX) {
  d {
    color: red;
  }
}
@supports (color: red) and
  (--Theme: RED  1PX) {
  e {
    color: blue;
  }
}
@media (min-width: future(1PX)),
  (min-width: "literal"),
  (min-width:),
  (min-width:1px 2px) {
  f {
    color: red;
  }
}
@media (/* keep */),
  (--MyQuery /* keep */) {
  g {
    color: red;
  }
}
@media;
@media , print;
@custom-media --Empty;

```
