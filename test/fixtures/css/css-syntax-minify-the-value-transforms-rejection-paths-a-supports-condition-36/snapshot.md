## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,18|12,17] whitespace[18,19] ident[19,22] whitespace[22,23] ident[23,26] whitespace[26,27] left-parenthesis[27,28] ident[28,37] colon[37,38] dimension[38,43|38,41|41,43]integer right-parenthesis[43,44] semicolon[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: AtRule[0,44] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,18] value="a.css" value[12,17]
    prelude[2]: Whitespace[18,19] value=" "
    prelude[3]: Ident[19,22] value="all"
    prelude[4]: Whitespace[22,23] value=" "
    prelude[5]: Ident[23,26] value="and"
    prelude[6]: Whitespace[26,27] value=" "
    prelude[7]: SimpleBlock[27,44] value="("
      value[0]: Ident[28,37] value="min-width"
      value[1]: Colon[37,38] value=":"
      value[2]: Dimension[38,43] name="px" value=400 integer name[41,43] value[38,41]
```

## prints {"mode":"beautify"}: code

```
@import url(a.css) all and (min-width: 400px);

```

## prints {"mode":"minify"}: code

```
@import url(a.css) (width>=400px);
```

## prints {"mode":"copy"}: code

```
@import url(a.css) all and (min-width:400px);
```
