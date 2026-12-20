## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,15|9,14] semicolon[15,16] whitespace[16,17] at-keyword[17,24|18,24] whitespace[24,25] string[25,32|26,31] semicolon[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules[0]: AtRule[0,15] name="IMPORT" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,15] value="a.css" value[9,14]
  rules[1]: AtRule[17,32] name="ImPoRt" name[18,24]
    prelude[0]: Whitespace[24,25] value=" "
    prelude[1]: String[25,32] value="b.css" value[26,31]
```

## prints {"mode":"beautify"}: code

```
@import "a.css";
@import "b.css";

```

## prints {"mode":"minify"}: code

```
@import "a.css";@import "b.css";
```

## prints {"mode":"copy"}: code

```
@IMPORT "a.css"; @ImPoRt "b.css";
```
