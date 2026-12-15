## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,17|12,16] whitespace[17,18] function[18,24|18,23] right-parenthesis[24,25] semicolon[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: AtRule[0,25] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,17] value="test" value[12,16]
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Function[18,25] name="layer" name[18,23]
```

## prints {"mode":"beautify"}: code

```
@import url(test) layer();

```

## prints {"mode":"minify"}: code

```
@import url(test) layer();
```

## prints {"mode":"copy"}: code

```
@import url(test) layer();
```
