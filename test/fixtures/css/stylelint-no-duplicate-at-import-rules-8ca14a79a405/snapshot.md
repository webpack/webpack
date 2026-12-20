## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,19|13,18] right-parenthesis[19,20] whitespace[20,21] ident[21,23] comma[23,24] whitespace[24,25] ident[25,35] semicolon[35,36] whitespace[36,37] at-keyword[37,44|38,44] whitespace[44,45] string[45,52|46,51] whitespace[52,53] ident[53,63] comma[63,64] whitespace[64,65] ident[65,71] comma[71,72] whitespace[72,73] ident[73,75] semicolon[75,76] end=76
```

## parses: tree

```
Stylesheet[0,76]
  rules[0]: AtRule[0,35] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,20] name="url" name[8,11]
      value: String[12,19] value="a.css" value[13,18]
    prelude[2]: Whitespace[20,21] value=" "
    prelude[3]: Ident[21,23] value="tv"
    prelude[4]: Comma[23,24] value=","
    prelude[5]: Whitespace[24,25] value=" "
    prelude[6]: Ident[25,35] value="projection"
  rules[1]: AtRule[37,75] name="import" name[38,44]
    prelude[0]: Whitespace[44,45] value=" "
    prelude[1]: String[45,52] value="a.css" value[46,51]
    prelude[2]: Whitespace[52,53] value=" "
    prelude[3]: Ident[53,63] value="projection"
    prelude[4]: Comma[63,64] value=","
    prelude[5]: Whitespace[64,65] value=" "
    prelude[6]: Ident[65,71] value="screen"
    prelude[7]: Comma[71,72] value=","
    prelude[8]: Whitespace[72,73] value=" "
    prelude[9]: Ident[73,75] value="tv"
```

## prints {"mode":"beautify"}: code

```
@import url("a.css") tv, projection;
@import "a.css" projection, screen, tv;

```

## prints {"mode":"minify"}: code

```
@import url(a.css) tv,projection;@import "a.css" projection,screen,tv;
```

## prints {"mode":"copy"}: code

```
@import url('a.css') tv, projection; @import 'a.css' projection, screen, tv;
```
