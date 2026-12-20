## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,20|12,19] whitespace[20,21] ident[21,26] semicolon[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: AtRule[0,26] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,20] value="foo.css" value[12,19]
    prelude[2]: Whitespace[20,21] value=" "
    prelude[3]: Ident[21,26] value="print"
```

## prints {"mode":"beautify"}: code

```
@import url(foo.css) print;

```

## prints {"mode":"minify"}: code

```
@import url(foo.css) print;
```

## prints {"mode":"copy"}: code

```
@import url(foo.css) print;
```
