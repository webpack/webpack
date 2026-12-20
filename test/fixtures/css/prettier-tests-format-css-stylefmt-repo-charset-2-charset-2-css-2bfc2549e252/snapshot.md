## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] string[9,16|10,15] whitespace[16,17] semicolon[17,18] whitespace[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: AtRule[0,17] name="charset" name[1,8]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: String[9,16] value="utf-8" value[10,15]
    prelude[2]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
@charset "utf-8";

```

## prints {"mode":"copy"}: code

```
@charset "utf-8" ;

```
