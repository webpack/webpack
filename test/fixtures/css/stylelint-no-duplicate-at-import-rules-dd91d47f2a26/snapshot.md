## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,19|13,18] right-parenthesis[19,20] whitespace[20,21] ident[21,23] semicolon[23,24] whitespace[24,25] at-keyword[25,32|26,32] whitespace[32,33] string[33,40|34,39] whitespace[40,41] ident[41,43] semicolon[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules[0]: AtRule[0,23] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,20] name="url" name[8,11]
      value: String[12,19] value="a.css" value[13,18]
    prelude[2]: Whitespace[20,21] value=" "
    prelude[3]: Ident[21,23] value="tv"
  rules[1]: AtRule[25,43] name="import" name[26,32]
    prelude[0]: Whitespace[32,33] value=" "
    prelude[1]: String[33,40] value="a.css" value[34,39]
    prelude[2]: Whitespace[40,41] value=" "
    prelude[3]: Ident[41,43] value="tv"
```

## prints {"mode":"beautify"}: code

```
@import url("a.css") tv;
@import "a.css" tv;

```

## prints {"mode":"minify"}: code

```
@import url(a.css) tv;@import "a.css" tv;
```

## prints {"mode":"copy"}: code

```
@import url('a.css') tv; @import 'a.css' tv;
```
