## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,19|13,18] right-parenthesis[19,20] whitespace[20,21] function[21,27|21,26] ident[27,31] right-parenthesis[31,32] semicolon[32,33] whitespace[33,34] at-keyword[34,41|35,41] whitespace[41,42] function[42,46|42,45] string[46,53|47,52] right-parenthesis[53,54] whitespace[54,55] function[55,61|55,60] ident[61,65] right-parenthesis[65,66] semicolon[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules[0]: AtRule[0,32] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,20] name="url" name[8,11]
      value: String[12,19] value="a.css" value[13,18]
    prelude[2]: Whitespace[20,21] value=" "
    prelude[3]: Function[21,32] name="layer" name[21,26]
      value: Ident[27,31] value="base"
  rules[1]: AtRule[34,66] name="import" name[35,41]
    prelude[0]: Whitespace[41,42] value=" "
    prelude[1]: Function[42,54] name="url" name[42,45]
      value: String[46,53] value="a.css" value[47,52]
    prelude[2]: Whitespace[54,55] value=" "
    prelude[3]: Function[55,66] name="layer" name[55,60]
      value: Ident[61,65] value="base"
```

## prints {"mode":"beautify"}: code

```
@import url("a.css") layer(base);
@import url("a.css") layer(base);

```

## prints {"mode":"minify"}: code

```
@import url(a.css) layer(base);@import url(a.css) layer(base);
```

## prints {"mode":"copy"}: code

```
@import url("a.css") layer(base); @import url("a.css") layer(base);
```
