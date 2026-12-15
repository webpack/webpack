## tokenizes: tokens

```
at-keyword[0,8|1,8] string[8,15|9,14] semicolon[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: AtRule[0,15] name="charset" name[1,8]
    prelude: String[8,15] value="utf-8" value[9,14]
```

## prints {"mode":"beautify"}: code

```
@charset"utf-8";

```

## prints {"mode":"copy"}: code

```
@charset"utf-8";
```
