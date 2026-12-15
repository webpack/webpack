## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] string[9,16|10,15] semicolon[16,17] whitespace[17,18] at-keyword[18,25|19,25] whitespace[25,26] string[26,35|27,34] semicolon[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules[0]: AtRule[0,16] name="charset" name[1,8]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: String[9,16] value="utf-8" value[10,15]
  rules[1]: AtRule[18,35] name="import" name[19,25]
    prelude[0]: Whitespace[25,26] value=" "
    prelude[1]: String[26,35] value="foo.css" value[27,34]
```

## prints {"mode":"beautify"}: code

```
@charset 'utf-8';
@import "foo.css";

```

## prints {"mode":"minify"}: code

```
@import "foo.css";
```

## prints {"mode":"copy"}: code

```
@charset 'utf-8';
@import 'foo.css';
```
