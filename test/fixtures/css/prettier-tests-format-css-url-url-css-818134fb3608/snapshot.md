## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,8] ident[8,18] colon[18,19] whitespace[19,20] url[20,39|24,38] semicolon[39,40] whitespace[40,43] ident[43,53] colon[53,54] whitespace[54,55] function[55,63|55,62] delim[63,64] ident[64,70] delim[70,71] ident[71,73] delim[73,74] ident[74,77] right-parenthesis[77,78] semicolon[78,79] whitespace[79,80] right-curly-bracket[80,81] whitespace[81,83] at-keyword[83,93|84,93] whitespace[93,94] left-curly-bracket[94,95] whitespace[95,98] ident[98,101] colon[101,102] whitespace[102,103] url[103,195|107,194] semicolon[195,196] whitespace[196,199] ident[199,202] colon[202,203] whitespace[203,204] url[204,231|208,230] semicolon[231,232] whitespace[232,235] ident[235,238] colon[238,239] whitespace[239,240] url[240,275|244,274] semicolon[275,276] whitespace[276,277] right-curly-bracket[277,278] whitespace[278,280] ident[280,281] whitespace[281,282] left-curly-bracket[282,283] whitespace[283,286] ident[286,293] colon[293,294] whitespace[294,295] url[295,328|299,327] semicolon[328,329] whitespace[329,332] ident[332,339] colon[339,340] whitespace[340,341] url[341,374|345,373] semicolon[374,375] whitespace[375,378] ident[378,385] colon[385,386] whitespace[386,387] url[387,420|391,419] semicolon[420,421] whitespace[421,424] ident[424,431] colon[431,432] whitespace[432,433] url[433,472|440,468] semicolon[472,473] whitespace[473,476] ident[476,483] colon[483,484] whitespace[484,485] url[485,524|492,520] semicolon[524,525] whitespace[525,528] ident[528,535] colon[535,536] whitespace[536,537] url[537,576|544,572] semicolon[576,577] whitespace[577,581] ident[581,591] colon[591,592] whitespace[592,597] ident[597,606] whitespace[606,607] url[607,640|611,639] comma[640,641] whitespace[641,646] ident[646,655] whitespace[655,656] url[656,689|660,688] comma[689,690] whitespace[690,695] ident[695,704] whitespace[704,705] url[705,738|709,737] comma[738,739] whitespace[739,744] ident[744,753] whitespace[753,754] url[754,793|761,789] comma[793,794] whitespace[794,799] ident[799,808] whitespace[808,809] url[809,848|816,844] comma[848,849] whitespace[849,854] ident[854,863] whitespace[863,864] url[864,903|871,899] comma[903,904] whitespace[904,909] ident[909,918] whitespace[918,919] url[919,946|923,945] comma[946,947] whitespace[947,952] ident[952,961] whitespace[961,962] url[962,997|966,996] whitespace[997,1002] ident[1002,1011] whitespace[1011,1012] url[1012,1104|1016,1103] semicolon[1104,1105] whitespace[1105,1108] semicolon[1108,1109] whitespace[1109,1110] right-curly-bracket[1110,1111] whitespace[1111,1112] end=1112
```

## parses: tree

```
Stylesheet[0,1112]
  rules[0]: QualifiedRule[0,81] block[4,81]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    declarations[0]: Declaration[8,39] name="background" name[8,18] value[20,39]
      value: Url[20,39] value="/images/bg.png" value[24,38]
    declarations[1]: Declaration[43,78] name="background" name[43,53] value[55,78]
      value: Function[55,78] name="-fb-url" name[55,62]
        value[0]: Delim[63,64] value="/"
        value[1]: Ident[64,70] value="images"
        value[2]: Delim[70,71] value="/"
        value[3]: Ident[71,73] value="bg"
        value[4]: Delim[73,74] value="."
        value[5]: Ident[74,77] value="png"
  rules[1]: AtRule[83,278] name="font-face" name[84,93] block[94,278]
    prelude: Whitespace[93,94] value=" "
    declarations[0]: Declaration[98,195] name="src" name[98,101] value[103,195]
      value: Url[103,195] value="RobotoFlex-VariableFont_GRAD,XTRA,YOPQ,YTAS,YTDE,YTFI,YTLC,YTUC,opsz,slnt,wdth,wght.ttf" value[107,194]
    declarations[1]: Declaration[199,231] name="src" name[199,202] value[204,231]
      value: Url[204,231] value="foo.ttf?query=foo,bar," value[208,230]
    declarations[2]: Declaration[235,275] name="src" name[235,238] value[240,275]
      value: Url[240,275] value="foo.woff2?foo=rgb(255,255,0)" value[244,274]
  rules[2]: QualifiedRule[280,1111] block[282,1111]
    prelude[0]: Ident[280,281] value="a"
    prelude[1]: Whitespace[281,282] value=" "
    declarations[0]: Declaration[286,328] name="content" name[286,293] value[295,328]
      value: Url[295,328] value="https://example.com/)).jpg" value[299,327]
    declarations[1]: Declaration[332,374] name="content" name[332,339] value[341,374]
      value: Url[341,374] value="https://example.com/((.jpg" value[345,373]
    declarations[2]: Declaration[378,420] name="content" name[378,385] value[387,420]
      value: Url[387,420] value="https://example.com/  .jpg" value[391,419]
    declarations[3]: Declaration[424,472] name="content" name[424,431] value[433,472]
      value: Url[433,472] value="https://example.com/)).jpg" value[440,468]
    declarations[4]: Declaration[476,524] name="content" name[476,483] value[485,524]
      value: Url[485,524] value="https://example.com/((.jpg" value[492,520]
    declarations[5]: Declaration[528,576] name="content" name[528,535] value[537,576]
      value: Url[537,576] value="https://example.com/  .jpg" value[544,572]
    declarations[6]: Declaration[581,1104] name="background" name[581,591] value[597,1104]
      value[0]: Ident[597,606] value="no-repeat"
      value[1]: Whitespace[606,607] value=" "
      value[2]: Url[607,640] value="https://example.com/)).jpg" value[611,639]
      value[3]: Comma[640,641] value=","
      value[4]: Whitespace[641,646] value="\n    "
      value[5]: Ident[646,655] value="no-repeat"
      value[6]: Whitespace[655,656] value=" "
      value[7]: Url[656,689] value="https://example.com/((.jpg" value[660,688]
      value[8]: Comma[689,690] value=","
      value[9]: Whitespace[690,695] value="\n    "
      value[10]: Ident[695,704] value="no-repeat"
      value[11]: Whitespace[704,705] value=" "
      value[12]: Url[705,738] value="https://example.com/  .jpg" value[709,737]
      value[13]: Comma[738,739] value=","
      value[14]: Whitespace[739,744] value="\n    "
      value[15]: Ident[744,753] value="no-repeat"
      value[16]: Whitespace[753,754] value=" "
      value[17]: Url[754,793] value="https://example.com/)).jpg" value[761,789]
      value[18]: Comma[793,794] value=","
      value[19]: Whitespace[794,799] value="\n    "
      value[20]: Ident[799,808] value="no-repeat"
      value[21]: Whitespace[808,809] value=" "
      value[22]: Url[809,848] value="https://example.com/((.jpg" value[816,844]
      value[23]: Comma[848,849] value=","
      value[24]: Whitespace[849,854] value="\n    "
      value[25]: Ident[854,863] value="no-repeat"
      value[26]: Whitespace[863,864] value=" "
      value[27]: Url[864,903] value="https://example.com/  .jpg" value[871,899]
      value[28]: Comma[903,904] value=","
      value[29]: Whitespace[904,909] value="\n    "
      value[30]: Ident[909,918] value="no-repeat"
      value[31]: Whitespace[918,919] value=" "
      value[32]: Url[919,946] value="foo.ttf?query=foo,bar," value[923,945]
      value[33]: Comma[946,947] value=","
      value[34]: Whitespace[947,952] value="\n    "
      value[35]: Ident[952,961] value="no-repeat"
      value[36]: Whitespace[961,962] value=" "
      value[37]: Url[962,997] value="foo.woff2?foo=rgb(255,255,0)" value[966,996]
      value[38]: Whitespace[997,1002] value="\n    "
      value[39]: Ident[1002,1011] value="no-repeat"
      value[40]: Whitespace[1011,1012] value=" "
      value[41]: Url[1012,1104] value="RobotoFlex-VariableFont_GRAD,XTRA,YOPQ,YTAS,YTDE,YTFI,YTLC,YTUC,opsz,slnt,wdth,wght.ttf" value[1016,1103]
```

## prints {"mode":"beautify"}: code

```
div {
  background: url(/images/bg.png);
  background: -fb-url(/images/bg.png);
}

@font-face {
  src: url(RobotoFlex-VariableFont_GRAD,XTRA,YOPQ,YTAS,YTDE,YTFI,YTLC,YTUC,opsz,slnt,wdth,wght.ttf);
  src: url(foo.ttf?query=foo,bar,);
  src: url(foo.woff2?foo=rgb\(255,255,0\));
}

a {
  content: url(https://example.com/\)\).jpg);
  content: url(https://example.com/\(\(.jpg);
  content: url(https://example.com/\ \ .jpg);
  content: url(   https://example.com/\)\).jpg   );
  content: url(   https://example.com/\(\(.jpg   );
  content: url(https://example.com/\ \ .jpg);

  background: no-repeat url(https://example.com/\)\).jpg),
    no-repeat url(https://example.com/\(\(.jpg),
    no-repeat url(https://example.com/\ \ .jpg),
    no-repeat url(   https://example.com/\)\).jpg   ),
    no-repeat url(   https://example.com/\(\(.jpg   ),
    no-repeat url(   https://example.com/\ \ .jpg   ),
    no-repeat url(foo.ttf?query=foo,bar,),
    no-repeat url(foo.woff2?foo=rgb\(255,255,0\))
    no-repeat url(RobotoFlex-VariableFont_GRAD,XTRA,YOPQ,YTAS,YTDE,YTFI,YTLC,YTUC,opsz,slnt,wdth,wght.ttf);
}

```

## prints {"mode":"minify"}: code

```
div{background:url(/images/bg.png);background:-fb-url(/images/bg.png)}@font-face{src:url(RobotoFlex-VariableFont_GRAD,XTRA,YOPQ,YTAS,YTDE,YTFI,YTLC,YTUC,opsz,slnt,wdth,wght.ttf);src:url(foo.ttf?query=foo,bar,);src:url(foo.woff2?foo=rgb\(255,255,0\))}a{content:url(https://example.com/\)\).jpg);content:url(https://example.com/\(\(.jpg);content:url(https://example.com/\ \ .jpg);background:no-repeat url(https://example.com/\)\).jpg),no-repeat url(https://example.com/\(\(.jpg),no-repeat url(https://example.com/\ \ .jpg),no-repeat url(https://example.com/\)\).jpg),no-repeat url(https://example.com/\(\(.jpg),no-repeat url(https://example.com/\ \ .jpg),no-repeat url(foo.ttf?query=foo,bar,),no-repeat url(foo.woff2?foo=rgb\(255,255,0\))no-repeat url(RobotoFlex-VariableFont_GRAD,XTRA,YOPQ,YTAS,YTDE,YTFI,YTLC,YTUC,opsz,slnt,wdth,wght.ttf)}
```

## prints {"mode":"copy"}: code

```
div {
  background: url(/images/bg.png);
  background: -fb-url(/images/bg.png);
}

@font-face {
  src: url(RobotoFlex-VariableFont_GRAD,XTRA,YOPQ,YTAS,YTDE,YTFI,YTLC,YTUC,opsz,slnt,wdth,wght.ttf);
  src: url(foo.ttf?query=foo,bar,);
  src: url(foo.woff2?foo=rgb\(255,255,0\));
}

a {
  content: url(https://example.com/\)\).jpg);
  content: url(https://example.com/\(\(.jpg);
  content: url(https://example.com/\ \ .jpg);
  content: url(   https://example.com/\)\).jpg   );
  content: url(   https://example.com/\(\(.jpg   );
  content: url(   https://example.com/\ \ .jpg   );

  background:
    no-repeat url(https://example.com/\)\).jpg),
    no-repeat url(https://example.com/\(\(.jpg),
    no-repeat url(https://example.com/\ \ .jpg),
    no-repeat url(   https://example.com/\)\).jpg   ),
    no-repeat url(   https://example.com/\(\(.jpg   ),
    no-repeat url(   https://example.com/\ \ .jpg   ),
    no-repeat url(foo.ttf?query=foo,bar,),
    no-repeat url(foo.woff2?foo=rgb\(255,255,0\))
    no-repeat url(RobotoFlex-VariableFont_GRAD,XTRA,YOPQ,YTAS,YTDE,YTFI,YTLC,YTUC,opsz,slnt,wdth,wght.ttf);
  ;
}

```
