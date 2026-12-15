## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,18|12,17] whitespace[18,19] function[19,28|19,27] left-parenthesis[28,29] whitespace[29,30] ident[30,37] whitespace[37,38] colon[38,39] whitespace[39,40] ident[40,44] whitespace[44,45] right-parenthesis[45,46] whitespace[46,47] ident[47,50] whitespace[50,51] left-parenthesis[51,52] whitespace[52,53] ident[53,56] whitespace[56,57] colon[57,58] whitespace[58,59] dimension[59,62|59,60|60,62]integer whitespace[62,63] right-parenthesis[63,64] right-parenthesis[64,65] semicolon[65,66] end=66
```

## parses: tree

```
Stylesheet[0,66]
  rules: AtRule[0,65] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,18] value="a.css" value[12,17]
    prelude[2]: Whitespace[18,19] value=" "
    prelude[3]: Function[19,65] name="supports" name[19,27]
      value[0]: SimpleBlock[28,46] value="("
        value[0]: Whitespace[29,30] value=" "
        value[1]: Ident[30,37] value="display"
        value[2]: Whitespace[37,38] value=" "
        value[3]: Colon[38,39] value=":"
        value[4]: Whitespace[39,40] value=" "
        value[5]: Ident[40,44] value="grid"
        value[6]: Whitespace[44,45] value=" "
      value[1]: Whitespace[46,47] value=" "
      value[2]: Ident[47,50] value="and"
      value[3]: Whitespace[50,51] value=" "
      value[4]: SimpleBlock[51,64] value="("
        value[0]: Whitespace[52,53] value=" "
        value[1]: Ident[53,56] value="gap"
        value[2]: Whitespace[56,57] value=" "
        value[3]: Colon[57,58] value=":"
        value[4]: Whitespace[58,59] value=" "
        value[5]: Dimension[59,62] name="px" value=1 integer name[60,62] value[59,60]
        value[6]: Whitespace[62,63] value=" "
```

## prints {"mode":"beautify"}: code

```
@import url(a.css) supports((display: grid) and (gap: 1px));

```

## prints {"mode":"minify"}: code

```
@import url(a.css) supports((display:grid) and (gap:1px));
```

## prints {"mode":"copy"}: code

```
@import url(a.css) supports(( display : grid ) and ( gap : 1px ));
```
