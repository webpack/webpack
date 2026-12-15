## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] ident[8,12] delim[12,13] semicolon[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: AtRule[0,13] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Ident[8,12] value="boom"
    prelude[2]: Delim[12,13] value="!"
```

## prints {"mode":"beautify"}: code

```
@import boom!;

```

## prints {"mode":"minify"}: code

```
@import boom!;
```

## prints {"mode":"copy"}: code

```
@import boom!;
```
