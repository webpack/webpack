## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] string[9,16|10,15] semicolon[16,17] whitespace[17,18] at-keyword[18,25|19,25] whitespace[25,26] string[26,33|27,32] semicolon[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules[0]: AtRule[0,16] name="charset" name[1,8]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: String[9,16] value="UTF-8" value[10,15]
  rules[1]: AtRule[18,33] name="import" name[19,25]
    prelude[0]: Whitespace[25,26] value=" "
    prelude[1]: String[26,33] value="x.css" value[27,32]
```

## prints {"mode":"beautify"}: code

```
@charset 'UTF-8';
@import "x.css";

```

## prints {"mode":"minify"}: code

```
@import "x.css";
```

## prints {"mode":"copy"}: code

```
@charset 'UTF-8'; @import 'x.css';
```
