## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,18|12,17] whitespace[18,19] left-parenthesis[19,20] ident[20,29] colon[29,30] dimension[30,35|30,33|33,35]integer right-parenthesis[35,36] whitespace[36,37] ident[37,40] whitespace[40,41] left-parenthesis[41,42] ident[42,51] colon[51,52] dimension[52,57|52,55|55,57]integer right-parenthesis[57,58] semicolon[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: AtRule[0,58] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,18] value="a.css" value[12,17]
    prelude[2]: Whitespace[18,19] value=" "
    prelude[3]: SimpleBlock[19,36] value="("
      value[0]: Ident[20,29] value="min-width"
      value[1]: Colon[29,30] value=":"
      value[2]: Dimension[30,35] name="px" value=400 integer name[33,35] value[30,33]
    prelude[4]: Whitespace[36,37] value=" "
    prelude[5]: Ident[37,40] value="and"
    prelude[6]: Whitespace[40,41] value=" "
    prelude[7]: SimpleBlock[41,58] value="("
      value[0]: Ident[42,51] value="max-width"
      value[1]: Colon[51,52] value=":"
      value[2]: Dimension[52,57] name="px" value=800 integer name[55,57] value[52,55]
```

## prints {"mode":"beautify"}: code

```
@import url(a.css) (min-width: 400px) and (max-width: 800px);

```

## prints {"mode":"minify"}: code

```
@import url(a.css) (400px<=width<=800px);
```

## prints {"mode":"copy"}: code

```
@import url(a.css) (min-width:400px) and (max-width:800px);
```
