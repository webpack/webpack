## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,18|12,17] whitespace[18,19] function[19,28|19,27] whitespace[28,29] ident[29,36] whitespace[36,37] colon[37,38] whitespace[38,39] ident[39,43] whitespace[43,44] right-parenthesis[44,45] whitespace[45,46] ident[46,52] semicolon[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: AtRule[0,52] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,18] value="a.css" value[12,17]
    prelude[2]: Whitespace[18,19] value=" "
    prelude[3]: Function[19,45] name="supports" name[19,27]
      value[0]: Whitespace[28,29] value=" "
      value[1]: Ident[29,36] value="display"
      value[2]: Whitespace[36,37] value=" "
      value[3]: Colon[37,38] value=":"
      value[4]: Whitespace[38,39] value=" "
      value[5]: Ident[39,43] value="grid"
      value[6]: Whitespace[43,44] value=" "
    prelude[4]: Whitespace[45,46] value=" "
    prelude[5]: Ident[46,52] value="screen"
```

## prints {"mode":"beautify"}: code

```
@import url(a.css) supports(display: grid) screen;

```

## prints {"mode":"minify"}: code

```
@import url(a.css) supports(display:grid) screen;
```

## prints {"mode":"copy"}: code

```
@import url(a.css) supports( display : grid ) screen;
```
