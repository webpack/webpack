## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] string[9,16|10,15] whitespace[16,17] at-keyword[17,24|18,24] whitespace[24,25] string[25,34|26,33] semicolon[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: AtRule[0,34] name="charset" name[1,8]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: String[9,16] value="utf-8" value[10,15]
    prelude[2]: Whitespace[16,17] value="\n"
    prelude[3]: AtKeyword[17,24] value="import" name[18,24]
    prelude[4]: Whitespace[24,25] value=" "
    prelude[5]: String[25,34] value="foo.css" value[26,33]
```

## prints {"mode":"beautify"}: code

```
@charset "utf-8" @import "foo.css";

```

## prints {"mode":"copy"}: code

```
@charset "utf-8"
@import "foo.css";
```
