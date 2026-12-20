## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] string[9,16|10,15] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: AtRule[0,16] name="charset" name[1,8]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: String[9,16] value="utf-8" value[10,15]
```

## prints {"mode":"beautify"}: code

```
@charset "utf-8";

```

## prints {"mode":"copy"}: code

```
@charset "utf-8"
```
