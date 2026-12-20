## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] string[9,16|10,15] semicolon[16,17] whitespace[17,18] ident[18,23] colon[23,24] whitespace[24,25] ident[25,28] semicolon[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: AtRule[0,16] name="charset" name[1,8]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: String[9,16] value="UTF-8" value[10,15]
```

## parses: errors

```
error[29,29]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
@charset "UTF-8";

```

## prints {"mode":"copy"}: code

```
@charset "UTF-8";
color: red;
```
