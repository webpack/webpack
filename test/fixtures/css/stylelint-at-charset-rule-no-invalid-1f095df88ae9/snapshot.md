## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] string[9,23|10,22] semicolon[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: AtRule[0,23] name="charset" name[1,8]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: String[9,23] value="windows-1252" value[10,22]
```

## prints {"mode":"beautify"}: code

```
@charset "windows-1252";

```

## prints {"mode":"copy"}: code

```
@charset "windows-1252";
```
