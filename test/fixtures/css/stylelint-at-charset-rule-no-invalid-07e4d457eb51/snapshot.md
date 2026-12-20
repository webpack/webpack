## tokenizes: tokens

```
whitespace[0,1] at-keyword[1,9|2,9] whitespace[9,10] string[10,17|11,16] semicolon[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: AtRule[1,17] name="charset" name[2,9]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: String[10,17] value="utf-8" value[11,16]
```

## prints {"mode":"beautify"}: code

```
@charset "utf-8";

```

## prints {"mode":"copy"}: code

```

@charset "utf-8";
```
