## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,31|12,30] semicolon[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: AtRule[0,31] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,31] value="http://example.com" value[12,30]
```

## prints {"mode":"beautify"}: code

```
@import url(http://example.com);

```

## prints {"mode":"minify"}: code

```
@import url(http://example.com);
```

## prints {"mode":"copy"}: code

```
@import url(http://example.com);
```
