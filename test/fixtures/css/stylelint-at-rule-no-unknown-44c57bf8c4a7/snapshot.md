## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] url[11,44|15,43] semicolon[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: AtRule[0,44] name="namespace" name[1,10]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Url[11,44] value="http://www.w3.org/1999/xhtml" value[15,43]
```

## prints {"mode":"beautify"}: code

```
@namespace url(http://www.w3.org/1999/xhtml);

```

## prints {"mode":"minify"}: code

```
@namespace url(http://www.w3.org/1999/xhtml);
```

## prints {"mode":"copy"}: code

```
@namespace url(http://www.w3.org/1999/xhtml);
```
