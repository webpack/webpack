## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,18|12,17] whitespace[18,19] ident[19,24] semicolon[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: AtRule[0,24] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,18] value="a.css" value[12,17]
    prelude[2]: Whitespace[18,19] value=" "
    prelude[3]: Ident[19,24] value="layer"
```

## prints {"mode":"beautify"}: code

```
@import url(a.css) layer;

```

## prints {"mode":"minify"}: code

```
@import url(a.css) layer;
```

## prints {"mode":"copy"}: code

```
@import url(a.css) layer;
```
