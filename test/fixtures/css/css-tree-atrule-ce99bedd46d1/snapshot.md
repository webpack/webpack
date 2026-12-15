## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,17|12,16] whitespace[17,18] ident[18,23] semicolon[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: AtRule[0,23] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,17] value="test" value[12,16]
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Ident[18,23] value="layer"
```

## prints {"mode":"beautify"}: code

```
@import url(test) layer;

```

## prints {"mode":"minify"}: code

```
@import url(test) layer;
```

## prints {"mode":"copy"}: code

```
@import url(test) layer;
```
