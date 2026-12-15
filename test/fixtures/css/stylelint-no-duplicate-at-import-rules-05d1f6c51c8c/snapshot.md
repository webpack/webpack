## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,15|9,14] whitespace[15,16] ident[16,22] semicolon[22,23] whitespace[23,24] at-keyword[24,31|25,31] whitespace[31,32] string[32,39|33,38] whitespace[39,40] ident[40,42] semicolon[42,43] whitespace[43,44] at-keyword[44,51|45,51] whitespace[51,52] string[52,59|53,58] whitespace[59,60] ident[60,62] semicolon[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules[0]: AtRule[0,22] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,15] value="a.css" value[9,14]
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: Ident[16,22] value="screen"
  rules[1]: AtRule[24,42] name="import" name[25,31]
    prelude[0]: Whitespace[31,32] value=" "
    prelude[1]: String[32,39] value="b.css" value[33,38]
    prelude[2]: Whitespace[39,40] value=" "
    prelude[3]: Ident[40,42] value="tv"
  rules[2]: AtRule[44,62] name="import" name[45,51]
    prelude[0]: Whitespace[51,52] value=" "
    prelude[1]: String[52,59] value="a.css" value[53,58]
    prelude[2]: Whitespace[59,60] value=" "
    prelude[3]: Ident[60,62] value="tv"
```

## prints {"mode":"beautify"}: code

```
@import "a.css" screen;
@import "b.css" tv;
@import "a.css" tv;

```

## prints {"mode":"copy"}: code

```
@import "a.css" screen; @import "b.css" tv; @import "a.css" tv;
```

## prints {"mode":"minify"}: code

```
@import "a.css" screen;@import "b.css" tv;@import "a.css" tv;
```
