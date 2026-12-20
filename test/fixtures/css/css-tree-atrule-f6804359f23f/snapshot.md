## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,17|12,16] semicolon[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: AtRule[0,17] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,17] value="test" value[12,16]
```

## prints {"mode":"beautify"}: code

```
@import url(test);

```

## prints {"mode":"minify"}: code

```
@import url(test);
```

## prints {"mode":"copy"}: code

```
@import url(test);
```
