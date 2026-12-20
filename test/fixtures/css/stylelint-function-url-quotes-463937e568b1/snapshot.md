## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] url[10,35|15,33] semicolon[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,35] name="document" name[1,9]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Url[10,35] value="http://www.w3.org/" value[15,33]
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
@document url( http://www.w3.org/ );
```
