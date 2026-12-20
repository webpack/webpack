## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] string[9,16|10,15] semicolon[16,17] whitespace[17,18] at-keyword[18,26|19,26] whitespace[26,27] string[27,34|28,33] semicolon[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules[0]: AtRule[0,16] name="charset" name[1,8]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: String[9,16] value="utf-8" value[10,15]
  rules[1]: AtRule[18,34] name="charset" name[19,26]
    prelude[0]: Whitespace[26,27] value=" "
    prelude[1]: String[27,34] value="utf-8" value[28,33]
```

## prints {"mode":"beautify"}: code

```
@charset "utf-8";
@charset "utf-8";

```

## prints {"mode":"copy"}: code

```
@charset "utf-8";
@charset "utf-8";
```
