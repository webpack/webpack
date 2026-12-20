## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,19|13,18] right-parenthesis[19,20] whitespace[20,21] function[21,30|21,29] ident[30,37] colon[37,38] whitespace[38,39] ident[39,43] right-parenthesis[43,44] semicolon[44,45] whitespace[45,46] at-keyword[46,53|47,53] whitespace[53,54] function[54,58|54,57] string[58,65|59,64] right-parenthesis[65,66] whitespace[66,67] function[67,76|67,75] ident[76,83] colon[83,84] whitespace[84,85] ident[85,89] right-parenthesis[89,90] semicolon[90,91] end=91
```

## parses: tree

```
Stylesheet[0,91]
  rules[0]: AtRule[0,44] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,20] name="url" name[8,11]
      value: String[12,19] value="a.css" value[13,18]
    prelude[2]: Whitespace[20,21] value=" "
    prelude[3]: Function[21,44] name="supports" name[21,29]
      value[0]: Ident[30,37] value="display"
      value[1]: Colon[37,38] value=":"
      value[2]: Whitespace[38,39] value=" "
      value[3]: Ident[39,43] value="grid"
  rules[1]: AtRule[46,90] name="import" name[47,53]
    prelude[0]: Whitespace[53,54] value=" "
    prelude[1]: Function[54,66] name="url" name[54,57]
      value: String[58,65] value="a.css" value[59,64]
    prelude[2]: Whitespace[66,67] value=" "
    prelude[3]: Function[67,90] name="supports" name[67,75]
      value[0]: Ident[76,83] value="display"
      value[1]: Colon[83,84] value=":"
      value[2]: Whitespace[84,85] value=" "
      value[3]: Ident[85,89] value="grid"
```

## prints {"mode":"beautify"}: code

```
@import url("a.css") supports(display: grid);
@import url("a.css") supports(display: grid);

```

## prints {"mode":"minify"}: code

```
@import url(a.css) supports(display:grid);@import url(a.css) supports(display:grid);
```

## prints {"mode":"copy"}: code

```
@import url("a.css") supports(display: grid); @import url("a.css") supports(display: grid);
```
