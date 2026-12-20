## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,19|13,18] right-parenthesis[19,20] whitespace[20,21] ident[21,26] semicolon[26,27] whitespace[27,28] at-keyword[28,35|29,35] whitespace[35,36] function[36,40|36,39] string[40,47|41,46] right-parenthesis[47,48] whitespace[48,49] ident[49,54] semicolon[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules[0]: AtRule[0,26] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,20] name="url" name[8,11]
      value: String[12,19] value="a.css" value[13,18]
    prelude[2]: Whitespace[20,21] value=" "
    prelude[3]: Ident[21,26] value="layer"
  rules[1]: AtRule[28,54] name="import" name[29,35]
    prelude[0]: Whitespace[35,36] value=" "
    prelude[1]: Function[36,48] name="url" name[36,39]
      value: String[40,47] value="a.css" value[41,46]
    prelude[2]: Whitespace[48,49] value=" "
    prelude[3]: Ident[49,54] value="layer"
```

## prints {"mode":"beautify"}: code

```
@import url("a.css") layer;
@import url("a.css") layer;

```

## prints {"mode":"minify"}: code

```
@import url(a.css) layer;@import url(a.css) layer;
```

## prints {"mode":"copy"}: code

```
@import url("a.css") layer; @import url("a.css") layer;
```
