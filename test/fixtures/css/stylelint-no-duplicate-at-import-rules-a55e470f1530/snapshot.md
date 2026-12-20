## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,19|13,18] right-parenthesis[19,20] whitespace[20,21] ident[21,26] whitespace[26,27] ident[27,29] semicolon[29,30] whitespace[30,31] at-keyword[31,38|32,38] whitespace[38,39] function[39,43|39,42] string[43,50|44,49] right-parenthesis[50,51] whitespace[51,52] ident[52,57] whitespace[57,58] ident[58,60] semicolon[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules[0]: AtRule[0,29] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,20] name="url" name[8,11]
      value: String[12,19] value="a.css" value[13,18]
    prelude[2]: Whitespace[20,21] value=" "
    prelude[3]: Ident[21,26] value="layer"
    prelude[4]: Whitespace[26,27] value=" "
    prelude[5]: Ident[27,29] value="tv"
  rules[1]: AtRule[31,60] name="import" name[32,38]
    prelude[0]: Whitespace[38,39] value=" "
    prelude[1]: Function[39,51] name="url" name[39,42]
      value: String[43,50] value="a.css" value[44,49]
    prelude[2]: Whitespace[51,52] value=" "
    prelude[3]: Ident[52,57] value="layer"
    prelude[4]: Whitespace[57,58] value=" "
    prelude[5]: Ident[58,60] value="tv"
```

## prints {"mode":"beautify"}: code

```
@import url("a.css") layer tv;
@import url("a.css") layer tv;

```

## prints {"mode":"minify"}: code

```
@import url(a.css) layer tv;@import url(a.css) layer tv;
```

## prints {"mode":"copy"}: code

```
@import url("a.css") layer tv; @import url("a.css") layer tv;
```
