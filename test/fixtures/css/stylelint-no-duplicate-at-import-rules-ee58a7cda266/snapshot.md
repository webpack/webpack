## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,15|9,14] whitespace[15,16] ident[16,18] comma[18,19] whitespace[19,20] left-parenthesis[20,21] ident[21,30] whitespace[30,31] colon[31,32] whitespace[32,33] dimension[33,38|33,36|36,38]integer right-parenthesis[38,39] semicolon[39,40] at-keyword[40,47|41,47] whitespace[47,48] url[48,58|52,57] whitespace[58,59] left-parenthesis[59,60] whitespace[60,62] ident[62,71] colon[71,72] dimension[72,77|72,75|75,77]integer whitespace[77,80] right-parenthesis[80,81] comma[81,82] whitespace[82,83] ident[83,85] semicolon[85,86] end=86
```

## parses: tree

```
Stylesheet[0,86]
  rules[0]: AtRule[0,39] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,15] value="a.css" value[9,14]
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: Ident[16,18] value="tv"
    prelude[4]: Comma[18,19] value=","
    prelude[5]: Whitespace[19,20] value=" "
    prelude[6]: SimpleBlock[20,39] value="("
      value[0]: Ident[21,30] value="min-width"
      value[1]: Whitespace[30,31] value=" "
      value[2]: Colon[31,32] value=":"
      value[3]: Whitespace[32,33] value=" "
      value[4]: Dimension[33,38] name="px" value=500 integer name[36,38] value[33,36]
  rules[1]: AtRule[40,85] name="import" name[41,47]
    prelude[0]: Whitespace[47,48] value=" "
    prelude[1]: Url[48,58] value="a.css" value[52,57]
    prelude[2]: Whitespace[58,59] value=" "
    prelude[3]: SimpleBlock[59,81] value="("
      value[0]: Whitespace[60,62] value="  "
      value[1]: Ident[62,71] value="min-width"
      value[2]: Colon[71,72] value=":"
      value[3]: Dimension[72,77] name="px" value=500 integer name[75,77] value[72,75]
      value[4]: Whitespace[77,80] value="   "
    prelude[4]: Comma[81,82] value=","
    prelude[5]: Whitespace[82,83] value=" "
    prelude[6]: Ident[83,85] value="tv"
```

## prints {"mode":"beautify"}: code

```
@import "a.css" tv, (min-width : 500px);
@import url(a.css) (  min-width:500px   ), tv;
```

## prints {"mode":"minify"}: code

```
@import "a.css" tv,(width>=500px);@import url(a.css) (width>=500px),tv;
```

## prints {"mode":"copy"}: code

```
@import "a.css" tv, (min-width : 500px);@import url(a.css) (  min-width:500px   ), tv;
```
