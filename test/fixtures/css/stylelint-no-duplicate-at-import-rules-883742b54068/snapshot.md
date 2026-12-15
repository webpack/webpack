## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,19|13,18] right-parenthesis[19,20] whitespace[20,21] function[21,27|21,26] ident[27,31] right-parenthesis[31,32] whitespace[32,33] ident[33,35] semicolon[35,36] whitespace[36,37] at-keyword[37,44|38,44] whitespace[44,45] function[45,49|45,48] string[49,56|50,55] right-parenthesis[56,57] whitespace[57,58] function[58,64|58,63] ident[64,68] right-parenthesis[68,69] whitespace[69,70] ident[70,72] semicolon[72,73] end=73
```

## parses: tree

```
Stylesheet[0,73]
  rules[0]: AtRule[0,35] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,20] name="url" name[8,11]
      value: String[12,19] value="a.css" value[13,18]
    prelude[2]: Whitespace[20,21] value=" "
    prelude[3]: Function[21,32] name="layer" name[21,26]
      value: Ident[27,31] value="base"
    prelude[4]: Whitespace[32,33] value=" "
    prelude[5]: Ident[33,35] value="tv"
  rules[1]: AtRule[37,72] name="import" name[38,44]
    prelude[0]: Whitespace[44,45] value=" "
    prelude[1]: Function[45,57] name="url" name[45,48]
      value: String[49,56] value="a.css" value[50,55]
    prelude[2]: Whitespace[57,58] value=" "
    prelude[3]: Function[58,69] name="layer" name[58,63]
      value: Ident[64,68] value="base"
    prelude[4]: Whitespace[69,70] value=" "
    prelude[5]: Ident[70,72] value="tv"
```

## prints {"mode":"beautify"}: code

```
@import url("a.css") layer(base) tv;
@import url("a.css") layer(base) tv;

```

## prints {"mode":"minify"}: code

```
@import url(a.css) layer(base) tv;@import url(a.css) layer(base) tv;
```

## prints {"mode":"copy"}: code

```
@import url("a.css") layer(base) tv; @import url("a.css") layer(base) tv;
```
