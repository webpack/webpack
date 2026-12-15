## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] url[10,33|14,32] semicolon[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: AtRule[0,33] name="document" name[1,9]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Url[10,33] value="http://www.w3.org/" value[14,32]
```

## prints {"mode":"beautify"}: code

```
@document url(http://www.w3.org/);

```

## prints {"mode":"minify"}: code

```
@document url(http://www.w3.org/);
```

## prints {"mode":"copy"}: code

```
@document url(http://www.w3.org/);
```
