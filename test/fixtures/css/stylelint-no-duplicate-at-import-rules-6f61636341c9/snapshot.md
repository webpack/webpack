## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,15|9,14] whitespace[15,16] function[16,25|16,24] ident[25,32] colon[32,33] whitespace[33,34] ident[34,38] right-parenthesis[38,39] whitespace[39,40] ident[40,42] semicolon[42,43] whitespace[43,44] at-keyword[44,51|45,51] whitespace[51,52] string[52,59|53,58] whitespace[59,60] function[60,69|60,68] ident[69,76] colon[76,77] whitespace[77,78] ident[78,82] right-parenthesis[82,83] whitespace[83,84] ident[84,86] semicolon[86,87] end=87
```

## parses: tree

```
Stylesheet[0,87]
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
  rules[1]: AtRule[44,86] name="import" name[45,51]
    prelude[0]: Whitespace[51,52] value=" "
    prelude[1]: String[52,59] value="a.css" value[53,58]
    prelude[2]: Whitespace[59,60] value=" "
    prelude[3]: Function[60,83] name="supports" name[60,68]
      value[0]: Ident[69,76] value="display"
      value[1]: Colon[76,77] value=":"
      value[2]: Whitespace[77,78] value=" "
      value[3]: Ident[78,82] value="grid"
    prelude[4]: Whitespace[83,84] value=" "
    prelude[5]: Ident[84,86] value="tv"
```

## prints {"mode":"beautify"}: code

```
@import "a.css" supports(display: flex) tv;
@import "a.css" supports(display: grid) tv;

```

## prints {"mode":"minify"}: code

```
@import "a.css" supports(display:flex) tv;@import "a.css" supports(display:grid) tv;
```

## prints {"mode":"copy"}: code

```
@import "a.css" supports(display: flex) tv; @import "a.css" supports(display: grid) tv;
```
