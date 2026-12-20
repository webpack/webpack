## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,18|12,17] whitespace[18,19] function[19,25|19,24] ident[25,26] right-parenthesis[26,27] whitespace[27,28] function[28,37|28,36] left-parenthesis[37,38] ident[38,47] colon[47,48] dimension[48,51|48,49|49,51]integer right-parenthesis[51,52] right-parenthesis[52,53] semicolon[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: AtRule[0,53] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,18] value="a.css" value[12,17]
    prelude[2]: Whitespace[18,19] value=" "
    prelude[3]: Function[19,27] name="layer" name[19,24]
      value: Ident[25,26] value="x"
    prelude[4]: Whitespace[27,28] value=" "
    prelude[5]: Function[28,53] name="supports" name[28,36]
      value: SimpleBlock[37,52] value="("
        value[0]: Ident[38,47] value="min-width"
        value[1]: Colon[47,48] value=":"
        value[2]: Dimension[48,51] name="px" value=1 integer name[49,51] value[48,49]
```

## prints {"mode":"beautify"}: code

```
@import url(a.css) layer(x) supports((min-width: 1px));

```

## prints {"mode":"minify"}: code

```
@import url(a.css) layer(x) supports((min-width:1px));
```

## prints {"mode":"copy"}: code

```
@import url(a.css) layer(x) supports((min-width:1px));
```
