## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] string[9,11|10,10] semicolon[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: AtRule[0,11] name="charset" name[1,8]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: String[9,11] value[10,10]
```

## prints {"mode":"beautify"}: code

```
@charset "";

```

## prints {"mode":"copy"}: code

```
@charset "";
```
