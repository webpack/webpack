## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,15|9,14] semicolon[15,16] whitespace[16,18] at-keyword[18,25|19,25] whitespace[25,26] string[26,33|27,32] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules[0]: AtRule[0,15] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,15] value="x.css" value[9,14]
  rules[1]: AtRule[18,33] name="import" name[19,25]
    prelude[0]: Whitespace[25,26] value=" "
    prelude[1]: String[26,33] value="y.css" value[27,32]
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
