## tokenizes: tokens

```
comment[0,27|2,25|0,2]/* whitespace[27,28] comment[28,180|30,178|28,30]/* whitespace[180,182] comment[182,204|184,202|182,184]/* whitespace[204,205] delim[205,206] ident[206,211] colon[211,212] ident[212,218] whitespace[218,219] left-curly-bracket[219,220] whitespace[220,221] ident[221,228] colon[228,229] whitespace[229,230] string[230,238|231,237] whitespace[238,239] right-curly-bracket[239,240] whitespace[240,241] delim[241,242] ident[242,247] colon[247,248] ident[248,253] whitespace[253,254] left-curly-bracket[254,255] whitespace[255,256] ident[256,263] colon[263,264] whitespace[264,265] string[265,275|266,274] whitespace[275,276] right-curly-bracket[276,277] whitespace[277,278] delim[278,279] ident[279,282] colon[282,283] ident[283,289] whitespace[289,290] left-curly-bracket[290,291] whitespace[291,292] ident[292,299] colon[299,300] whitespace[300,301] string[301,308|302,307] whitespace[308,309] right-curly-bracket[309,310] whitespace[310,311] delim[311,312] ident[312,319] left-curly-bracket[319,320] whitespace[320,321] ident[321,326] colon[326,327] whitespace[327,328] ident[328,331] whitespace[331,332] right-curly-bracket[332,333] whitespace[333,334] end=334
```

## parses: tree

```
Stylesheet[27,334]
  rules[0]: QualifiedRule[205,240] block[219,240]
    prelude[0]: Delim[205,206] value="."
    prelude[1]: Ident[206,211] value="mdi-a"
    prelude[2]: Colon[211,212] value=":"
    prelude[3]: Ident[212,218] value="before"
    prelude[4]: Whitespace[218,219] value=" "
    declarations: Declaration[221,239] name="content" name[221,228] value[230,238]
      value: String[230,238] value="󰇉" value[231,237]
  rules[1]: QualifiedRule[241,277] block[254,277]
    prelude[0]: Delim[241,242] value="."
    prelude[1]: Ident[242,247] value="emoji"
    prelude[2]: Colon[247,248] value=":"
    prelude[3]: Ident[248,253] value="after"
    prelude[4]: Whitespace[253,254] value=" "
    declarations: Declaration[256,276] name="content" name[256,263] value[265,275]
      value: String[265,275] value="😀!" value[266,274]
  rules[2]: QualifiedRule[278,310] block[290,310]
    prelude[0]: Delim[278,279] value="."
    prelude[1]: Ident[279,282] value="bmp"
    prelude[2]: Colon[282,283] value=":"
    prelude[3]: Ident[283,289] value="before"
    prelude[4]: Whitespace[289,290] value=" "
    declarations: Declaration[292,309] name="content" name[292,299] value[301,308]
      value: String[301,308] value="" value[302,307]
  rules[3]: QualifiedRule[311,333] block[319,333]
    prelude[0]: Delim[311,312] value="."
    prelude[1]: Ident[312,319] value="😀"
    declarations: Declaration[321,332] name="color" name[321,326] value[328,331]
      value: Ident[328,331] value="red"
```

## prints {"mode":"minify"}: code

```
/*! Icons 1.0 | MIT */.mdi-a:before{content:"\F01C9"}.emoji:after{content:"\1F600 !"}.bmp:before{content:"\e900"}.\1F600 {color:red}
```

## prints {"print":"cssMinify","environment":{"browsers":["and_chr 156","and_ff 159","and_qq 14.9","and_uc 15.5","android 156","chrome 156","chrome 155","chrome 154","chrome 153","chrome 152","chrome 151","chrome 150","chrome 109","edge 155","edge 154","edge 153","edge 152","firefox 159","firefox 158","firefox 156","firefox 155","firefox 153","ios_saf 27.0","ios_saf 26.6","ios_saf 26.5","ios_saf 18.5-18.7","kaios 3.0-3.1","kaios 2.5","op_mini all","op_mob 80","opera 135","opera 134","safari 27","safari 26.6","samsung 30","samsung 29"],"vendorPrefixes":true},"svg":false,"minimizer":{"extractComments":true}}: code

```
@charset "UTF-8";.mdi-a:before{content:"󰇉"}.emoji:after{content:"😀!"}.bmp:before{content:"\e900"}.\1F600 {color:red}
```

## prints {"print":"cssMinify","environment":{"browsers":["and_chr 156","and_ff 159","and_qq 14.9","and_uc 15.5","android 156","chrome 156","chrome 155","chrome 154","chrome 153","chrome 152","chrome 151","chrome 150","chrome 109","edge 155","edge 154","edge 153","edge 152","firefox 159","firefox 158","firefox 156","firefox 155","firefox 153","ios_saf 27.0","ios_saf 26.6","ios_saf 26.5","ios_saf 18.5-18.7","kaios 3.0-3.1","kaios 2.5","op_mini all","op_mob 80","opera 135","opera 134","safari 27","safari 26.6","samsung 30","samsung 29"],"vendorPrefixes":true},"svg":false,"minimizer":{"extractComments":true}}: minimizer

```
{"map":{"version":3,"file":"index.css","sources":["index.css"],"sourcesContent":["/* cssom: declareCharset */\n/* A string's escape of a character past U+FFFF is written as the character,\n   and the stylesheet then opens with `@charset` so it is read as UTF-8. */\n\n/*! Icons 1.0 | MIT */\n.mdi-a:before { content: \"\\F01C9\" }\n.emoji:after { content: \"\\1F600 !\" }\n.bmp:before { content: \"\\e900\" }\n.\\1F600 { color: red }\n"],"names":[],"mappings":"iBAKA,2BACA,2BACA,4BACA"},"extractedComments":["/*! Icons 1.0 | MIT */"]}
```
