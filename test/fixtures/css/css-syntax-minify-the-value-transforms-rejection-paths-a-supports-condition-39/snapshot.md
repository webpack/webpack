## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,18|12,17] whitespace[18,19] ident[19,24] whitespace[24,25] ident[25,28] semicolon[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: AtRule[0,28] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,18] value="A.css" value[12,17]
    prelude[2]: Whitespace[18,19] value=" "
    prelude[3]: Ident[19,24] value="LAYER"
    prelude[4]: Whitespace[24,25] value=" "
    prelude[5]: Ident[25,28] value="ALL"
```

## prints {"mode":"beautify"}: code

```
@import url(A.css) LAYER all;

```

## prints {"mode":"minify"}: code

```
@import url(A.css) LAYER all;
```

## prints {"mode":"copy"}: code

```
@import url(A.css) LAYER ALL;
```
