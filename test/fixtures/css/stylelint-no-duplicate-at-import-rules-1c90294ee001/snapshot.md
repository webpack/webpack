## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,19|13,18] right-parenthesis[19,20] whitespace[20,21] function[21,27|21,26] ident[27,31] right-parenthesis[31,32] whitespace[32,33] function[33,42|33,41] ident[42,49] colon[49,50] whitespace[50,51] ident[51,55] right-parenthesis[55,56] whitespace[56,57] ident[57,63] comma[63,64] whitespace[64,65] ident[65,67] semicolon[67,68] whitespace[68,69] at-keyword[69,76|70,76] whitespace[76,77] function[77,81|77,80] string[81,88|82,87] right-parenthesis[88,89] whitespace[89,90] function[90,96|90,95] ident[96,100] right-parenthesis[100,101] whitespace[101,102] function[102,111|102,110] ident[111,118] colon[118,119] whitespace[119,120] ident[120,124] right-parenthesis[124,125] whitespace[125,126] ident[126,128] semicolon[128,129] end=129
```

## parses: tree

```
Stylesheet[0,129]
  rules[0]: AtRule[0,67] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,20] name="url" name[8,11]
      value: String[12,19] value="a.css" value[13,18]
    prelude[2]: Whitespace[20,21] value=" "
    prelude[3]: Function[21,32] name="layer" name[21,26]
      value: Ident[27,31] value="base"
    prelude[4]: Whitespace[32,33] value=" "
    prelude[5]: Function[33,56] name="supports" name[33,41]
      value[0]: Ident[42,49] value="display"
      value[1]: Colon[49,50] value=":"
      value[2]: Whitespace[50,51] value=" "
      value[3]: Ident[51,55] value="grid"
    prelude[6]: Whitespace[56,57] value=" "
    prelude[7]: Ident[57,63] value="screen"
    prelude[8]: Comma[63,64] value=","
    prelude[9]: Whitespace[64,65] value=" "
    prelude[10]: Ident[65,67] value="tv"
  rules[1]: AtRule[69,128] name="import" name[70,76]
    prelude[0]: Whitespace[76,77] value=" "
    prelude[1]: Function[77,89] name="url" name[77,80]
      value: String[81,88] value="a.css" value[82,87]
    prelude[2]: Whitespace[89,90] value=" "
    prelude[3]: Function[90,101] name="layer" name[90,95]
      value: Ident[96,100] value="base"
    prelude[4]: Whitespace[101,102] value=" "
    prelude[5]: Function[102,125] name="supports" name[102,110]
      value[0]: Ident[111,118] value="display"
      value[1]: Colon[118,119] value=":"
      value[2]: Whitespace[119,120] value=" "
      value[3]: Ident[120,124] value="grid"
    prelude[6]: Whitespace[125,126] value=" "
    prelude[7]: Ident[126,128] value="tv"
```

## prints {"mode":"beautify"}: code

```
@import url("a.css") layer(base) supports(display: grid) screen, tv;
@import url("a.css") layer(base) supports(display: grid) tv;

```

## prints {"mode":"minify"}: code

```
@import url(a.css) layer(base) supports(display:grid) screen,tv;@import url(a.css) layer(base) supports(display:grid) tv;
```

## prints {"mode":"copy"}: code

```
@import url("a.css") layer(base) supports(display: grid) screen, tv; @import url("a.css") layer(base) supports(display: grid) tv;
```
