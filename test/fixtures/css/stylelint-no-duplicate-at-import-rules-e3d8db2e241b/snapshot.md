## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,15|9,14] whitespace[15,16] left-parenthesis[16,17] ident[17,26] whitespace[26,27] colon[27,28] whitespace[28,29] dimension[29,34|29,32|32,34]integer right-parenthesis[34,35] semicolon[35,36] at-keyword[36,43|37,43] whitespace[43,44] url[44,54|48,53] whitespace[54,55] left-parenthesis[55,56] whitespace[56,58] ident[58,67] colon[67,68] dimension[68,73|68,71|71,73]integer whitespace[73,76] right-parenthesis[76,77] semicolon[77,78] end=78
```

## parses: tree

```
Stylesheet[0,78]
  rules[0]: AtRule[0,35] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,15] value="a.css" value[9,14]
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: SimpleBlock[16,35] value="("
      value[0]: Ident[17,26] value="min-width"
      value[1]: Whitespace[26,27] value=" "
      value[2]: Colon[27,28] value=":"
      value[3]: Whitespace[28,29] value=" "
      value[4]: Dimension[29,34] name="px" value=500 integer name[32,34] value[29,32]
  rules[1]: AtRule[36,77] name="import" name[37,43]
    prelude[0]: Whitespace[43,44] value=" "
    prelude[1]: Url[44,54] value="a.css" value[48,53]
    prelude[2]: Whitespace[54,55] value=" "
    prelude[3]: SimpleBlock[55,77] value="("
      value[0]: Whitespace[56,58] value="  "
      value[1]: Ident[58,67] value="min-width"
      value[2]: Colon[67,68] value=":"
      value[3]: Dimension[68,73] name="px" value=500 integer name[71,73] value[68,71]
      value[4]: Whitespace[73,76] value="   "
```

## prints {"mode":"beautify"}: code

```
@import "a.css" (min-width : 500px);
@import url(a.css) (  min-width:500px   );
```

## prints {"mode":"minify"}: code

```
@import "a.css" (width>=500px);@import url(a.css) (width>=500px);
```

## prints {"mode":"copy"}: code

```
@import "a.css" (min-width : 500px);@import url(a.css) (  min-width:500px   );
```
