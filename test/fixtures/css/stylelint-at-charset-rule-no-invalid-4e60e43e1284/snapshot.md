## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] ident[9,14] semicolon[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: AtRule[0,14] name="charset" name[1,8]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: Ident[9,14] value="utf-8"
```

## prints {"mode":"beautify"}: code

```
@charset utf-8;

```

## prints {"mode":"copy"}: code

```
@charset utf-8;
```
