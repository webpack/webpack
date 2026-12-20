## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,19|13,18] right-parenthesis[19,20] whitespace[20,21] function[21,27|21,26] ident[27,31] right-parenthesis[31,32] whitespace[32,33] function[33,42|33,41] ident[42,49] colon[49,50] whitespace[50,51] ident[51,55] right-parenthesis[55,56] whitespace[56,57] ident[57,59] semicolon[59,60] whitespace[60,61] at-keyword[61,68|62,68] whitespace[68,69] function[69,73|69,72] string[73,80|74,79] right-parenthesis[80,81] whitespace[81,82] function[82,88|82,87] ident[88,92] right-parenthesis[92,93] whitespace[93,94] function[94,103|94,102] ident[103,110] colon[110,111] whitespace[111,112] ident[112,116] right-parenthesis[116,117] whitespace[117,118] ident[118,120] semicolon[120,121] end=121
```

## parses: tree

```
Stylesheet[0,121]
  rules[0]: AtRule[0,59] name="import" name[1,7]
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
    prelude[7]: Ident[57,59] value="tv"
  rules[1]: AtRule[61,120] name="import" name[62,68]
    prelude[0]: Whitespace[68,69] value=" "
    prelude[1]: Function[69,81] name="url" name[69,72]
      value: String[73,80] value="a.css" value[74,79]
    prelude[2]: Whitespace[81,82] value=" "
    prelude[3]: Function[82,93] name="layer" name[82,87]
      value: Ident[88,92] value="base"
    prelude[4]: Whitespace[93,94] value=" "
    prelude[5]: Function[94,117] name="supports" name[94,102]
      value[0]: Ident[103,110] value="display"
      value[1]: Colon[110,111] value=":"
      value[2]: Whitespace[111,112] value=" "
      value[3]: Ident[112,116] value="grid"
    prelude[6]: Whitespace[117,118] value=" "
    prelude[7]: Ident[118,120] value="tv"
```

## prints {"mode":"beautify"}: code

```
@import url("a.css") layer(base) supports(display: grid) tv;
@import url("a.css") layer(base) supports(display: grid) tv;

```

## prints {"mode":"minify"}: code

```
@import url(a.css) layer(base) supports(display:grid) tv;@import url(a.css) layer(base) supports(display:grid) tv;
```

## prints {"mode":"copy"}: code

```
@import url("a.css") layer(base) supports(display: grid) tv; @import url("a.css") layer(base) supports(display: grid) tv;
```
