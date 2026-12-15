## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,10] string[10,17|11,16] semicolon[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: AtRule[0,17] name="CHARSET" name[1,8]
    prelude[0]: Whitespace[8,10] value="  "
    prelude[1]: String[10,17] value="utf-8" value[11,16]
```

## prints {"mode":"beautify"}: code

```
@CHARSET "utf-8";

```

## prints {"mode":"copy"}: code

```
@CHARSET  "utf-8";
```
