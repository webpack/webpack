## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,18|12,17] whitespace[18,19] function[19,28|19,27] ident[28,35] colon[35,36] whitespace[36,37] ident[37,41] whitespace[41,42] delim[42,43] whitespace[43,44] ident[44,53] right-parenthesis[53,54] semicolon[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: AtRule[0,54] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,18] value="a.css" value[12,17]
    prelude[2]: Whitespace[18,19] value=" "
    prelude[3]: Function[19,54] name="supports" name[19,27]
      value[0]: Ident[28,35] value="display"
      value[1]: Colon[35,36] value=":"
      value[2]: Whitespace[36,37] value=" "
      value[3]: Ident[37,41] value="grid"
      value[4]: Whitespace[41,42] value=" "
      value[5]: Delim[42,43] value="!"
      value[6]: Whitespace[43,44] value=" "
      value[7]: Ident[44,53] value="important"
```

## prints {"mode":"beautify"}: code

```
@import url(a.css) supports(display: grid ! important);

```

## prints {"mode":"minify"}: code

```
@import url(a.css) supports(display:grid!important);
```

## prints {"mode":"copy"}: code

```
@import url(a.css) supports(display: grid ! important);
```
