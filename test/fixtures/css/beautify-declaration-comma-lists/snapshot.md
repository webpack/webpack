## tokenizes: tokens

```
delim[0,1] ident[1,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,13] ident[13,23] colon[23,24] whitespace[24,25] number[25,26]integer whitespace[26,27] dimension[27,31|27,28|28,31]integer whitespace[31,32] dimension[32,36|32,33|33,36]integer whitespace[36,37] function[37,42|37,41] number[42,43]integer comma[43,44] whitespace[44,45] number[45,46]integer comma[46,47] whitespace[47,48] number[48,49]integer comma[49,50] whitespace[50,51] number[51,55]number right-parenthesis[55,56] comma[56,57] whitespace[57,58] number[58,59]integer whitespace[59,60] dimension[60,66|60,63|63,66]number whitespace[66,67] dimension[67,71|67,68|68,71]integer whitespace[71,72] function[72,77|72,76] number[77,78]integer comma[78,79] whitespace[79,80] number[80,81]integer comma[81,82] whitespace[82,83] number[83,84]integer comma[84,85] whitespace[85,86] number[86,90]number right-parenthesis[90,91] semicolon[91,92] whitespace[92,95] ident[95,105] colon[105,106] whitespace[106,107] number[107,108]integer whitespace[108,109] number[109,110]integer whitespace[110,111] ident[111,114] comma[114,115] whitespace[115,116] dimension[116,119|116,117|117,119]integer whitespace[119,120] dimension[120,123|120,121|121,123]integer whitespace[123,124] ident[124,128] whitespace[128,129] delim[129,130] ident[130,139] semicolon[139,140] whitespace[140,143] ident[143,154] colon[154,155] whitespace[155,156] ident[156,161] comma[161,162] whitespace[162,163] ident[163,173] semicolon[173,174] whitespace[174,177] ident[177,188] colon[188,189] whitespace[189,190] string[190,196|191,195] comma[196,197] whitespace[197,198] ident[198,211] comma[211,212] whitespace[212,213] string[213,229|214,228] comma[229,230] whitespace[230,231] ident[231,240] comma[240,241] whitespace[241,242] ident[242,247] comma[247,248] whitespace[248,249] ident[249,259] semicolon[259,260] whitespace[260,263] ident[263,272] colon[272,273] whitespace[273,274] ident[274,284] whitespace[284,285] dimension[285,287|285,286|286,287]integer whitespace[287,288] ident[288,294] comma[294,295] whitespace[295,296] ident[296,307] whitespace[307,308] dimension[308,310|308,309|309,310]integer whitespace[310,311] ident[311,318] semicolon[318,319] whitespace[319,322] ident[322,338] colon[338,339] whitespace[339,340] url[340,375|344,374] comma[375,376] whitespace[376,377] function[377,381|377,380] string[381,403|382,402] right-parenthesis[403,404] semicolon[404,405] whitespace[405,408] ident[408,415] colon[415,416] whitespace[416,417] string[417,432|418,431] comma[432,433] whitespace[433,434] string[434,450|435,449] semicolon[450,451] whitespace[451,454] ident[454,465] colon[465,466] whitespace[466,467] ident[467,472] comma[472,473] whitespace[473,474] ident[474,479] comma[479,480] whitespace[480,481] ident[481,486] whitespace[486,487] delim[487,488] ident[488,497] semicolon[497,498] whitespace[498,501] ident[501,509] colon[509,510] whitespace[510,511] number[511,512]integer whitespace[512,513] number[513,514]integer whitespace[514,515] ident[515,518] comma[518,519] whitespace[519,520] dimension[520,523|520,521|521,523]integer whitespace[523,524] dimension[524,527|524,525|525,527]integer whitespace[527,528] ident[528,532] semicolon[532,533] whitespace[533,534] right-curly-bracket[534,535] whitespace[535,536] at-keyword[536,542|537,542] whitespace[542,543] ident[543,548] whitespace[548,549] left-curly-bracket[549,550] whitespace[550,553] delim[553,554] ident[554,560] whitespace[560,561] left-curly-bracket[561,562] whitespace[562,567] ident[567,577] colon[577,578] whitespace[578,579] number[579,580]integer whitespace[580,581] dimension[581,585|581,582|582,585]integer whitespace[585,586] dimension[586,590|586,587|587,590]integer whitespace[590,591] function[591,596|591,595] number[596,597]integer comma[597,598] whitespace[598,599] number[599,600]integer comma[600,601] whitespace[601,602] number[602,603]integer comma[603,604] whitespace[604,605] number[605,609]number right-parenthesis[609,610] comma[610,611] whitespace[611,612] number[612,613]integer whitespace[613,614] dimension[614,620|614,617|617,620]number whitespace[620,621] dimension[621,625|621,622|622,625]integer whitespace[625,626] function[626,631|626,630] number[631,632]integer comma[632,633] whitespace[633,634] number[634,635]integer comma[635,636] whitespace[636,637] number[637,638]integer comma[638,639] whitespace[639,640] number[640,644]number right-parenthesis[644,645] semicolon[645,646] whitespace[646,649] right-curly-bracket[649,650] whitespace[650,651] right-curly-bracket[651,652] whitespace[652,653] at-keyword[653,663|654,663] whitespace[663,664] left-curly-bracket[664,665] whitespace[665,668] ident[668,671] colon[671,672] whitespace[672,673] url[673,688|677,687] function[688,695|688,694] string[695,702|696,701] right-parenthesis[702,703] comma[703,704] whitespace[704,705] url[705,719|709,718] function[719,726|719,725] string[726,732|727,731] right-parenthesis[732,733] semicolon[733,734] whitespace[734,735] right-curly-bracket[735,736] whitespace[736,737] end=737
```

## parses: tree

```
Stylesheet[0,737]
  rules[0]: QualifiedRule[0,535] block[9,535]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,8] value="example"
    prelude[2]: Whitespace[8,9] value=" "
    declarations[0]: Declaration[13,91] name="box-shadow" name[13,23] value[25,91]
      value[0]: Number[25,26] value=0 integer value[25,26]
      value[1]: Whitespace[26,27] value=" "
      value[2]: Dimension[27,31] name="rem" value=1 integer name[28,31] value[27,28]
      value[3]: Whitespace[31,32] value=" "
      value[4]: Dimension[32,36] name="rem" value=6 integer name[33,36] value[32,33]
      value[5]: Whitespace[36,37] value=" "
      value[6]: Function[37,56] name="rgba" name[37,41]
        value[0]: Number[42,43] value=0 integer value[42,43]
        value[1]: Comma[43,44] value=","
        value[2]: Whitespace[44,45] value=" "
        value[3]: Number[45,46] value=0 integer value[45,46]
        value[4]: Comma[46,47] value=","
        value[5]: Whitespace[47,48] value=" "
        value[6]: Number[48,49] value=0 integer value[48,49]
        value[7]: Comma[49,50] value=","
        value[8]: Whitespace[50,51] value=" "
        value[9]: Number[51,55] value=0.18 value[51,55]
      value[7]: Comma[56,57] value=","
      value[8]: Whitespace[57,58] value=" "
      value[9]: Number[58,59] value=0 integer value[58,59]
      value[10]: Whitespace[59,60] value=" "
      value[11]: Dimension[60,66] name="rem" value=0.3 name[63,66] value[60,63]
      value[12]: Whitespace[66,67] value=" "
      value[13]: Dimension[67,71] name="rem" value=1 integer name[68,71] value[67,68]
      value[14]: Whitespace[71,72] value=" "
      value[15]: Function[72,91] name="rgba" name[72,76]
        value[0]: Number[77,78] value=0 integer value[77,78]
        value[1]: Comma[78,79] value=","
        value[2]: Whitespace[79,80] value=" "
        value[3]: Number[80,81] value=0 integer value[80,81]
        value[4]: Comma[81,82] value=","
        value[5]: Whitespace[82,83] value=" "
        value[6]: Number[83,84] value=0 integer value[83,84]
        value[7]: Comma[84,85] value=","
        value[8]: Whitespace[85,86] value=" "
        value[9]: Number[86,90] value=0.17 value[86,90]
    declarations[1]: Declaration[95,139] name="box-shadow" important name[95,105] value[107,128]
      value[0]: Number[107,108] value=0 integer value[107,108]
      value[1]: Whitespace[108,109] value=" "
      value[2]: Number[109,110] value=0 integer value[109,110]
      value[3]: Whitespace[110,111] value=" "
      value[4]: Ident[111,114] value="red"
      value[5]: Comma[114,115] value=","
      value[6]: Whitespace[115,116] value=" "
      value[7]: Dimension[116,119] name="px" value=1 integer name[117,119] value[116,117]
      value[8]: Whitespace[119,120] value=" "
      value[9]: Dimension[120,123] name="px" value=1 integer name[121,123] value[120,121]
      value[10]: Whitespace[123,124] value=" "
      value[11]: Ident[124,128] value="blue"
    declarations[2]: Declaration[143,173] name="font-family" name[143,154] value[156,173]
      value[0]: Ident[156,161] value="Arial"
      value[1]: Comma[161,162] value=","
      value[2]: Whitespace[162,163] value=" "
      value[3]: Ident[163,173] value="sans-serif"
    declarations[3]: Declaration[177,259] name="font-family" name[177,188] value[190,259]
      value[0]: String[190,196] value="Lato" value[191,195]
      value[1]: Comma[196,197] value=","
      value[2]: Whitespace[197,198] value=" "
      value[3]: Ident[198,211] value="-apple-system"
      value[4]: Comma[211,212] value=","
      value[5]: Whitespace[212,213] value=" "
      value[6]: String[213,229] value="Helvetica Neue" value[214,228]
      value[7]: Comma[229,230] value=","
      value[8]: Whitespace[230,231] value=" "
      value[9]: Ident[231,240] value="Helvetica"
      value[10]: Comma[240,241] value=","
      value[11]: Whitespace[241,242] value=" "
      value[12]: Ident[242,247] value="Arial"
      value[13]: Comma[247,248] value=","
      value[14]: Whitespace[248,249] value=" "
      value[15]: Ident[249,259] value="sans-serif"
    declarations[4]: Declaration[263,318] name="animation" name[263,272] value[274,318]
      value[0]: Ident[274,284] value="first-name"
      value[1]: Whitespace[284,285] value=" "
      value[2]: Dimension[285,287] name="s" value=1 integer name[286,287] value[285,286]
      value[3]: Whitespace[287,288] value=" "
      value[4]: Ident[288,294] value="linear"
      value[5]: Comma[294,295] value=","
      value[6]: Whitespace[295,296] value=" "
      value[7]: Ident[296,307] value="second-name"
      value[8]: Whitespace[307,308] value=" "
      value[9]: Dimension[308,310] name="s" value=2 integer name[309,310] value[308,309]
      value[10]: Whitespace[310,311] value=" "
      value[11]: Ident[311,318] value="ease-in"
    declarations[5]: Declaration[322,404] name="background-image" name[322,338] value[340,404]
      value[0]: Url[340,375] value="data:image/svg+xml;base64,AAAA" value[344,374]
      value[1]: Comma[375,376] value=","
      value[2]: Whitespace[376,377] value=" "
      value[3]: Function[377,404] name="url" name[377,380]
        value: String[381,403] value="/path/with,comma.svg" value[382,402]
    declarations[6]: Declaration[408,450] name="content" name[408,415] value[417,450]
      value[0]: String[417,432] value="first, quoted" value[418,431]
      value[1]: Comma[432,433] value=","
      value[2]: Whitespace[433,434] value=" "
      value[3]: String[434,450] value="second, quoted" value[435,449]
    declarations[7]: Declaration[454,497] name="font-family" important name[454,465] value[467,486]
      value[0]: Ident[467,472] value="ab"
      value[1]: Comma[472,473] value=","
      value[2]: Whitespace[473,474] value=" "
      value[3]: Ident[474,479] value="cd"
      value[4]: Comma[479,480] value=","
      value[5]: Whitespace[480,481] value=" "
      value[6]: Ident[481,486] value="ef"
    declarations[8]: Declaration[501,532] name="--opaque" name[501,509] value[511,532]
      value[0]: Number[511,512] value=0 integer value[511,512]
      value[1]: Whitespace[512,513] value=" "
      value[2]: Number[513,514] value=0 integer value[513,514]
      value[3]: Whitespace[514,515] value=" "
      value[4]: Ident[515,518] value="red"
      value[5]: Comma[518,519] value=","
      value[6]: Whitespace[519,520] value=" "
      value[7]: Dimension[520,523] name="px" value=1 integer name[521,523] value[520,521]
      value[8]: Whitespace[523,524] value=" "
      value[9]: Dimension[524,527] name="px" value=1 integer name[525,527] value[524,525]
      value[10]: Whitespace[527,528] value=" "
      value[11]: Ident[528,532] value="blue"
  rules[1]: AtRule[536,652] name="media" name[537,542] block[549,652]
    prelude[0]: Whitespace[542,543] value=" "
    prelude[1]: Ident[543,548] value="print"
    prelude[2]: Whitespace[548,549] value=" "
    rules: QualifiedRule[553,650] block[561,650]
      prelude[0]: Delim[553,554] value="."
      prelude[1]: Ident[554,560] value="nested"
      prelude[2]: Whitespace[560,561] value=" "
      declarations: Declaration[567,645] name="box-shadow" name[567,577] value[579,645]
        value[0]: Number[579,580] value=0 integer value[579,580]
        value[1]: Whitespace[580,581] value=" "
        value[2]: Dimension[581,585] name="rem" value=1 integer name[582,585] value[581,582]
        value[3]: Whitespace[585,586] value=" "
        value[4]: Dimension[586,590] name="rem" value=6 integer name[587,590] value[586,587]
        value[5]: Whitespace[590,591] value=" "
        value[6]: Function[591,610] name="rgba" name[591,595]
          value[0]: Number[596,597] value=0 integer value[596,597]
          value[1]: Comma[597,598] value=","
          value[2]: Whitespace[598,599] value=" "
          value[3]: Number[599,600] value=0 integer value[599,600]
          value[4]: Comma[600,601] value=","
          value[5]: Whitespace[601,602] value=" "
          value[6]: Number[602,603] value=0 integer value[602,603]
          value[7]: Comma[603,604] value=","
          value[8]: Whitespace[604,605] value=" "
          value[9]: Number[605,609] value=0.18 value[605,609]
        value[7]: Comma[610,611] value=","
        value[8]: Whitespace[611,612] value=" "
        value[9]: Number[612,613] value=0 integer value[612,613]
        value[10]: Whitespace[613,614] value=" "
        value[11]: Dimension[614,620] name="rem" value=0.3 name[617,620] value[614,617]
        value[12]: Whitespace[620,621] value=" "
        value[13]: Dimension[621,625] name="rem" value=1 integer name[622,625] value[621,622]
        value[14]: Whitespace[625,626] value=" "
        value[15]: Function[626,645] name="rgba" name[626,630]
          value[0]: Number[631,632] value=0 integer value[631,632]
          value[1]: Comma[632,633] value=","
          value[2]: Whitespace[633,634] value=" "
          value[3]: Number[634,635] value=0 integer value[634,635]
          value[4]: Comma[635,636] value=","
          value[5]: Whitespace[636,637] value=" "
          value[6]: Number[637,638] value=0 integer value[637,638]
          value[7]: Comma[638,639] value=","
          value[8]: Whitespace[639,640] value=" "
          value[9]: Number[640,644] value=0.17 value[640,644]
  rules[2]: AtRule[653,736] name="font-face" name[654,663] block[664,736]
    prelude: Whitespace[663,664] value=" "
    declarations: Declaration[668,733] name="src" name[668,671] value[673,733]
      value[0]: Url[673,688] value="/one.woff2" value[677,687]
      value[1]: Function[688,703] name="format" name[688,694]
        value: String[695,702] value="woff2" value[696,701]
      value[2]: Comma[703,704] value=","
      value[3]: Whitespace[704,705] value=" "
      value[4]: Url[705,719] value="/two.woff" value[709,718]
      value[5]: Function[719,733] name="format" name[719,725]
        value: String[726,732] value="woff" value[727,731]
```

## prints {"mode":"beautify"}: code

```
.example {
  box-shadow:
    0 1rem 6rem rgba(0, 0, 0, 0.18),
    0 0.3rem 1rem rgba(0, 0, 0, 0.17);
  box-shadow:
    0 0 red,
    1px 1px blue !important;
  font-family: Arial, sans-serif;
  font-family:
    "Lato", -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif;
  animation:
    first-name 1s linear,
    second-name 2s ease-in;
  background-image:
    url(data:image/svg+xml;base64,AAAA), url("/path/with,comma.svg");
  content: "first, quoted", "second, quoted";
  font-family: \61 b, \63 d, \65 f !important;
  --opaque: 0 0 red, 1px 1px blue;
}
@media print {
  .nested {
    box-shadow:
      0 1rem 6rem rgba(0, 0, 0, 0.18),
      0 0.3rem 1rem rgba(0, 0, 0, 0.17);
  }
}
@font-face {
  src:
    url(/one.woff2) format("woff2"),
    url(/two.woff) format("woff");
}

```

## prints {"mode":"minify"}: code

```
.example{content:"first, quoted","second, quoted";--opaque:0 0 red,1px 1px blue;background-image:url(data:image/svg+xml;base64,AAAA),url(/path/with,comma.svg);font-family:Arial,sans-serif;font-family:Lato,-apple-system,Helvetica Neue,Helvetica,Arial,sans-serif;font-family:ab,cd,ef!important;animation:first-name 1s linear,second-name 2s ease-in;box-shadow:0 1rem 6rem#0000002e,0 .3rem 1rem#0000002b;box-shadow:0 0 red,1px 1px blue!important}@media print{.nested{box-shadow:0 1rem 6rem#0000002e,0 .3rem 1rem#0000002b}}@font-face{src:url(/one.woff2)format("woff2"),url(/two.woff)format("woff")}
```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
.example {
  box-shadow:
    0 1rem 6rem rgba(0, 0, 0, 0.18),
    0 0.3rem 1rem rgba(0, 0, 0, 0.17);
  box-shadow:
    0 0 red,
    1px 1px blue !important;
  font-family: Arial, sans-serif;
  font-family:
    "Lato", -apple-system,
    "Helvetica Neue", Helvetica, Arial,
    sans-serif;
  animation:
    first-name 1s linear,
    second-name 2s ease-in;
  background-image:
    url(data:image/svg+xml;base64,AAAA),
    url("/path/with,comma.svg");
  content:
    "first, quoted", "second, quoted";
  font-family:
    \61 b, \63 d, \65 f !important;
  --opaque: 0 0 red, 1px 1px blue;
}
@media print {
  .nested {
    box-shadow:
      0 1rem 6rem rgba(0, 0, 0, 0.18),
      0 0.3rem 1rem rgba(0, 0, 0, 0.17);
  }
}
@font-face {
  src:
    url(/one.woff2) format("woff2"),
    url(/two.woff) format("woff");
}

```

## prints {"mode":"beautify","printWidth":120,"tabWidth":4,"source":"input.css"}: code

```
.example {
    box-shadow:
        0 1rem 6rem rgba(0, 0, 0, 0.18),
        0 0.3rem 1rem rgba(0, 0, 0, 0.17);
    box-shadow:
        0 0 red,
        1px 1px blue !important;
    font-family: Arial, sans-serif;
    font-family: "Lato", -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif;
    animation:
        first-name 1s linear,
        second-name 2s ease-in;
    background-image: url(data:image/svg+xml;base64,AAAA), url("/path/with,comma.svg");
    content: "first, quoted", "second, quoted";
    font-family: \61 b, \63 d, \65 f !important;
    --opaque: 0 0 red, 1px 1px blue;
}
@media print {
    .nested {
        box-shadow:
            0 1rem 6rem rgba(0, 0, 0, 0.18),
            0 0.3rem 1rem rgba(0, 0, 0, 0.17);
    }
}
@font-face {
    src:
        url(/one.woff2) format("woff2"),
        url(/two.woff) format("woff");
}

```

## prints {"mode":"copy"}: code

```
.example {
  box-shadow: 0 1rem 6rem rgba(0, 0, 0, 0.18), 0 0.3rem 1rem rgba(0, 0, 0, 0.17);
  box-shadow: 0 0 red, 1px 1px blue !important;
  font-family: Arial, sans-serif;
  font-family: "Lato", -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif;
  animation: first-name 1s linear, second-name 2s ease-in;
  background-image: url(data:image/svg+xml;base64,AAAA), url("/path/with,comma.svg");
  content: "first, quoted", "second, quoted";
  font-family: \61 b, \63 d, \65 f !important;
  --opaque: 0 0 red, 1px 1px blue;
}
@media print {
  .nested {
    box-shadow: 0 1rem 6rem rgba(0, 0, 0, 0.18), 0 0.3rem 1rem rgba(0, 0, 0, 0.17);
  }
}
@font-face {
  src: url(/one.woff2)format("woff2"), url(/two.woff)format("woff");
}

```
