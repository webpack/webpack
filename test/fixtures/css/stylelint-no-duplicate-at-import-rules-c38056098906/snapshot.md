## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,19|13,18] right-parenthesis[19,20] whitespace[20,21] ident[21,31] semicolon[31,32] whitespace[32,33] at-keyword[33,40|34,40] whitespace[40,41] function[41,45|41,44] string[45,52|46,51] right-parenthesis[52,53] whitespace[53,54] ident[54,56] semicolon[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules[0]: AtRule[0,31] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,20] name="url" name[8,11]
      value: String[12,19] value="a.css" value[13,18]
    prelude[2]: Whitespace[20,21] value=" "
    prelude[3]: Ident[21,31] value="projection"
  rules[1]: AtRule[33,56] name="import" name[34,40]
    prelude[0]: Whitespace[40,41] value=" "
    prelude[1]: Function[41,53] name="url" name[41,44]
      value: String[45,52] value="a.css" value[46,51]
    prelude[2]: Whitespace[53,54] value=" "
    prelude[3]: Ident[54,56] value="tv"
```

## prints {"mode":"beautify"}: code

```
@import url("a.css") projection;
@import url("a.css") tv;

```

## prints {"mode":"minify"}: code

```
@import url(a.css) projection;@import url(a.css) tv;
```

## prints {"mode":"copy"}: code

```
@import url('a.css') projection; @import url('a.css') tv;
```
