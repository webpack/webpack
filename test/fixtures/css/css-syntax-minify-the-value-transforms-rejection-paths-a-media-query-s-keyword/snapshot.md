## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,18|12,17] whitespace[18,19] ident[19,25] whitespace[25,26] ident[26,29] comment[29,33|31,31|29,31]/* left-parenthesis[33,34] ident[34,39] right-parenthesis[39,40] semicolon[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,40] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,18] value="a.css" value[12,17]
    prelude[2]: Whitespace[18,19] value=" "
    prelude[3]: Ident[19,25] value="screen"
    prelude[4]: Whitespace[25,26] value=" "
    prelude[5]: Ident[26,29] value="and"
    prelude[6]: SimpleBlock[33,40] value="("
      value: Ident[34,39] value="hover"
```

## prints {"mode":"beautify"}: code

```
@import url(a.css) screen and /**/ (hover);

```

## prints {"mode":"minify"}: code

```
@import url(a.css) screen and/**/(hover);
```

## prints {"mode":"copy"}: code

```
@import url(a.css) screen and/**/(hover);
```
