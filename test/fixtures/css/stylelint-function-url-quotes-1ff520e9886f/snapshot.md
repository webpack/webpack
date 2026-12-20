## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,20|12,19] semicolon[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: AtRule[0,20] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,20] value="foo.css" value[12,19]
```

## prints {"mode":"beautify"}: code

```
@import url(foo.css);

```

## prints {"mode":"minify"}: code

```
@import url(foo.css);
```

## prints {"mode":"copy"}: code

```
@import url(foo.css);
```
