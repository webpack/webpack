## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,15|9,14] whitespace[15,16] function[16,25|16,24] ident[25,32] colon[32,33] whitespace[33,34] ident[34,38] right-parenthesis[38,39] whitespace[39,40] ident[40,42] semicolon[42,43] whitespace[43,44] at-keyword[44,51|45,51] whitespace[51,52] string[52,59|53,58] whitespace[59,60] ident[60,65] whitespace[65,66] ident[66,68] semicolon[68,69] end=69
```

## parses: tree

```
Stylesheet[0,69]
  rules[0]: AtRule[0,42] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,15] value="a.css" value[9,14]
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: Function[16,39] name="supports" name[16,24]
      value[0]: Ident[25,32] value="display"
      value[1]: Colon[32,33] value=":"
      value[2]: Whitespace[33,34] value=" "
      value[3]: Ident[34,38] value="flex"
    prelude[4]: Whitespace[39,40] value=" "
    prelude[5]: Ident[40,42] value="tv"
  rules[1]: AtRule[44,68] name="import" name[45,51]
    prelude[0]: Whitespace[51,52] value=" "
    prelude[1]: String[52,59] value="a.css" value[53,58]
    prelude[2]: Whitespace[59,60] value=" "
    prelude[3]: Ident[60,65] value="layer"
    prelude[4]: Whitespace[65,66] value=" "
    prelude[5]: Ident[66,68] value="tv"
```

## prints {"mode":"beautify"}: code

```
@import "a.css" supports(display: flex) tv;
@import "a.css" layer tv;

```

## prints {"mode":"minify"}: code

```
@import "a.css" supports(display:flex) tv;@import "a.css" layer tv;
```

## prints {"mode":"copy"}: code

```
@import "a.css" supports(display: flex) tv; @import "a.css" layer tv;
```
