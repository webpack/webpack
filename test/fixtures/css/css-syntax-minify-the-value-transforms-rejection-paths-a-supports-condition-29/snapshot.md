## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,18|12,17] semicolon[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: AtRule[0,18] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,18] value="a.css" value[12,17]
```

## prints {"mode":"beautify"}: code

```
@import url(a.css);

```

## prints {"mode":"minify"}: code

```
@import url(a.css);
```

## prints {"mode":"copy"}: code

```
@import url(a.css);
```
