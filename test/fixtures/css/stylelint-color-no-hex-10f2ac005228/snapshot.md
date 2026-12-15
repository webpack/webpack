## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,24] colon[24,25] whitespace[25,26] ident[26,35] semicolon[35,36] whitespace[36,37] ident[37,40] colon[40,41] whitespace[41,42] bad-url[42,104] whitespace[104,105] function[105,112|105,111] string[112,118|113,117] right-parenthesis[118,119] comma[119,120] whitespace[120,121] url[121,148|125,147] whitespace[148,149] function[149,156|149,155] string[156,166|157,165] right-parenthesis[166,167] comma[167,168] whitespace[168,169] url[169,206|173,205] whitespace[206,207] function[207,214|207,213] string[214,219|215,218] right-parenthesis[219,220] semicolon[220,221] whitespace[221,222] ident[222,233] colon[233,234] whitespace[234,235] ident[235,241] semicolon[241,242] whitespace[242,243] ident[243,253] colon[253,254] whitespace[254,255] ident[255,261] semicolon[261,262] whitespace[262,263] right-curly-bracket[263,264] end=264
```

## parses: tree

```
Stylesheet[0,264]
  rules: AtRule[0,264] name="font-face" name[1,10] block[11,264]
    prelude: Whitespace[10,11] value=" "
    declarations[0]: Declaration[13,35] name="font-family" name[13,24] value[26,35]
      value: Ident[26,35] value="dashicons"
    declarations[1]: Declaration[37,220] name="src" name[37,40] value[42,220]
      value[0]: BadUrl[42,104] value="url(data:application/font-woff;charset=utf-8;base64, ABCDEF==)"
      value[1]: Whitespace[104,105] value=" "
      value[2]: Function[105,119] name="format" name[105,111]
        value: String[112,118] value="woff" value[113,117]
      value[3]: Comma[119,120] value=","
      value[4]: Whitespace[120,121] value="\n"
      value[5]: Url[121,148] value="../fonts/dashicons.ttf" value[125,147]
      value[6]: Whitespace[148,149] value=" "
      value[7]: Function[149,167] name="format" name[149,155]
        value: String[156,166] value="truetype" value[157,165]
      value[8]: Comma[167,168] value=","
      value[9]: Whitespace[168,169] value="\n"
      value[10]: Url[169,206] value="../fonts/dashicons.svg#dashicons" value[173,205]
      value[11]: Whitespace[206,207] value=" "
      value[12]: Function[207,220] name="format" name[207,213]
        value: String[214,219] value="svg" value[215,218]
    declarations[2]: Declaration[222,241] name="font-weight" name[222,233] value[235,241]
      value: Ident[235,241] value="normal"
    declarations[3]: Declaration[243,261] name="font-style" name[243,253] value[255,261]
      value: Ident[255,261] value="normal"
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-family: dashicons;
  src: url(data:application/font-woff;charset=utf-8;base64, ABCDEF==) format("woff"), url(../fonts/dashicons.ttf) format("truetype"), url(../fonts/dashicons.svg#dashicons) format("svg");
  font-weight: normal;
  font-style: normal;
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-family:dashicons;src:url(data:application/font-woff;charset=utf-8;base64, ABCDEF==)format("woff"),url(../fonts/dashicons.ttf)format("truetype"),url(../fonts/dashicons.svg#dashicons)format("svg");font-weight:400;font-style:normal}
```

## prints {"mode":"copy"}: code

```
@font-face {
font-family: dashicons;
src: url(data:application/font-woff;charset=utf-8;base64, ABCDEF==) format("woff"),
url(../fonts/dashicons.ttf) format("truetype"),
url(../fonts/dashicons.svg#dashicons) format("svg");
font-weight: normal;
font-style: normal;
}
```
