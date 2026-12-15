## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] string[9,26|10,25] semicolon[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: AtRule[0,26] name="charset" name[1,8]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: String[9,26] value="not-an-encoding" value[10,25]
```

## prints {"mode":"beautify"}: code

```
@charset "not-an-encoding";

```

## prints {"mode":"copy"}: code

```
@charset "not-an-encoding";
```
