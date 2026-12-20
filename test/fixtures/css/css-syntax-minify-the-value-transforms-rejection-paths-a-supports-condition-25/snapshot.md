## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,18|12,17] whitespace[18,19] function[19,28|19,27] left-parenthesis[28,29] ident[29,30] colon[30,31] ident[31,32] right-parenthesis[32,33] comment[33,37|35,35|33,35]/* ident[37,39] whitespace[39,40] left-parenthesis[40,41] ident[41,42] colon[42,43] ident[43,44] right-parenthesis[44,45] right-parenthesis[45,46] semicolon[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: AtRule[0,46] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,18] value="a.css" value[12,17]
    prelude[2]: Whitespace[18,19] value=" "
    prelude[3]: Function[19,46] name="supports" name[19,27]
      value[0]: SimpleBlock[28,33] value="("
        value[0]: Ident[29,30] value="a"
        value[1]: Colon[30,31] value=":"
        value[2]: Ident[31,32] value="b"
      value[1]: Ident[37,39] value="or"
      value[2]: Whitespace[39,40] value=" "
      value[3]: SimpleBlock[40,45] value="("
        value[0]: Ident[41,42] value="c"
        value[1]: Colon[42,43] value=":"
        value[2]: Ident[43,44] value="d"
```

## prints {"mode":"beautify"}: code

```
@import url(a.css) supports((a:b)/**/or (c:d));

```

## prints {"mode":"minify"}: code

```
@import url(a.css) supports((a:b)or (c:d));
```

## prints {"mode":"copy"}: code

```
@import url(a.css) supports((a:b)/**/or (c:d));
```
