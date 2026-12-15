## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,15|9,14] semicolon[15,16] whitespace[16,17] at-keyword[17,24|18,24] whitespace[24,25] string[25,32|26,31] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules[0]: AtRule[0,15] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,15] value="x.css" value[9,14]
  rules[1]: AtRule[17,32] name="import" name[18,24]
    prelude[0]: Whitespace[24,25] value=" "
    prelude[1]: String[25,32] value="y.css" value[26,31]
```

## prints {"mode":"beautify"}: code

```
@import "x.css";
@import "y.css";

```

## prints {"mode":"minify"}: code

```
@import "x.css";@import "y.css";
```

## prints {"mode":"copy"}: code

```
@import 'x.css';
@import 'y.css'
```
