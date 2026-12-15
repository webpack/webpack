## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,19|13,18] right-parenthesis[19,20] whitespace[20,21] function[21,27|21,26] ident[27,31] right-parenthesis[31,32] whitespace[32,33] function[33,42|33,41] ident[42,49] colon[49,50] whitespace[50,51] ident[51,55] right-parenthesis[55,56] semicolon[56,57] whitespace[57,58] at-keyword[58,65|59,65] whitespace[65,66] function[66,70|66,69] string[70,77|71,76] right-parenthesis[77,78] whitespace[78,79] function[79,85|79,84] ident[85,89] right-parenthesis[89,90] whitespace[90,91] function[91,100|91,99] ident[100,107] colon[107,108] whitespace[108,109] ident[109,113] right-parenthesis[113,114] semicolon[114,115] end=115
```

## parses: tree

```
Stylesheet[0,115]
  rules[0]: AtRule[0,56] name="import" name[1,7]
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
  rules[1]: AtRule[58,114] name="import" name[59,65]
    prelude[0]: Whitespace[65,66] value=" "
    prelude[1]: Function[66,78] name="url" name[66,69]
      value: String[70,77] value="a.css" value[71,76]
    prelude[2]: Whitespace[78,79] value=" "
    prelude[3]: Function[79,90] name="layer" name[79,84]
      value: Ident[85,89] value="base"
    prelude[4]: Whitespace[90,91] value=" "
    prelude[5]: Function[91,114] name="supports" name[91,99]
      value[0]: Ident[100,107] value="display"
      value[1]: Colon[107,108] value=":"
      value[2]: Whitespace[108,109] value=" "
      value[3]: Ident[109,113] value="grid"
```

## prints {"mode":"beautify"}: code

```
@import url("a.css") layer(base) supports(display: grid);
@import url("a.css") layer(base) supports(display: grid);

```

## prints {"mode":"minify"}: code

```
@import url(a.css) layer(base) supports(display:grid);@import url(a.css) layer(base) supports(display:grid);
```

## prints {"mode":"copy"}: code

```
@import url("a.css") layer(base) supports(display: grid); @import url("a.css") layer(base) supports(display: grid);
```
