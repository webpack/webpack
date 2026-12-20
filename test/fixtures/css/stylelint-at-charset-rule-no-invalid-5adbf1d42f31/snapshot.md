## tokenizes: tokens

```
comment[0,9|2,7|0,2]/* whitespace[9,10] at-keyword[10,18|11,18] whitespace[18,19] string[19,26|20,25] semicolon[26,27] end=27
```

## parses: tree

```
Stylesheet[9,27]
  rules: AtRule[10,26] name="charset" name[11,18]
    prelude[0]: Whitespace[18,19] value=" "
    prelude[1]: String[19,26] value="utf-8" value[20,25]
```

## prints {"mode":"beautify"}: code

```
/* foo */
@charset "utf-8";

```

## prints {"mode":"copy"}: code

```
/* foo */
@charset "utf-8";
```
