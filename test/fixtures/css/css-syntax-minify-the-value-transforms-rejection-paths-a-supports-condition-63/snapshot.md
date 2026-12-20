## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,15|9,14] whitespace[15,16] function[16,22|16,21] whitespace[22,23] ident[23,24] whitespace[24,25] right-parenthesis[25,26] whitespace[26,27] function[27,36|27,35] whitespace[36,37] ident[37,44] whitespace[44,45] colon[45,46] whitespace[46,47] ident[47,51] whitespace[51,52] right-parenthesis[52,53] whitespace[53,54] ident[54,60] semicolon[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: AtRule[0,60] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,15] value="a.css" value[9,14]
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: Function[16,26] name="layer" name[16,21]
      value[0]: Whitespace[22,23] value=" "
      value[1]: Ident[23,24] value="x"
      value[2]: Whitespace[24,25] value=" "
    prelude[4]: Whitespace[26,27] value=" "
    prelude[5]: Function[27,53] name="supports" name[27,35]
      value[0]: Whitespace[36,37] value=" "
      value[1]: Ident[37,44] value="display"
      value[2]: Whitespace[44,45] value=" "
      value[3]: Colon[45,46] value=":"
      value[4]: Whitespace[46,47] value=" "
      value[5]: Ident[47,51] value="grid"
      value[6]: Whitespace[51,52] value=" "
    prelude[6]: Whitespace[53,54] value=" "
    prelude[7]: Ident[54,60] value="screen"
```

## prints {"mode":"beautify"}: code

```
@import "a.css" layer( x ) supports(display: grid) screen;

```

## prints {"mode":"minify"}: code

```
@import "a.css" layer(x) supports(display:grid) screen;
```

## prints {"mode":"copy"}: code

```
@import "a.css" layer( x ) supports( display : grid ) screen;
```
