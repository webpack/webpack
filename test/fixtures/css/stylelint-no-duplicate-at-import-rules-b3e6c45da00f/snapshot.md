## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,15|9,14] whitespace[15,16] function[16,25|16,24] ident[25,32] colon[32,33] whitespace[33,34] ident[34,38] right-parenthesis[38,39] semicolon[39,40] whitespace[40,41] at-keyword[41,48|42,48] whitespace[48,49] string[49,56|50,55] whitespace[56,57] ident[57,62] semicolon[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules[0]: AtRule[0,39] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,15] value="a.css" value[9,14]
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: Function[16,39] name="supports" name[16,24]
      value[0]: Ident[25,32] value="display"
      value[1]: Colon[32,33] value=":"
      value[2]: Whitespace[33,34] value=" "
      value[3]: Ident[34,38] value="flex"
  rules[1]: AtRule[41,62] name="import" name[42,48]
    prelude[0]: Whitespace[48,49] value=" "
    prelude[1]: String[49,56] value="a.css" value[50,55]
    prelude[2]: Whitespace[56,57] value=" "
    prelude[3]: Ident[57,62] value="layer"
```

## prints {"mode":"beautify"}: code

```
@import "a.css" supports(display: flex);
@import "a.css" layer;

```

## prints {"mode":"minify"}: code

```
@import "a.css" supports(display:flex);@import "a.css" layer;
```

## prints {"mode":"copy"}: code

```
@import "a.css" supports(display: flex); @import "a.css" layer;
```
