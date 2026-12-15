## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] string[9,12|10,11] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: AtRule[0,12] name="charset" name[1,8]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: String[9,12] value=" " value[10,11]
```

## prints {"mode":"beautify"}: code

```
@charset " ";

```

## prints {"mode":"copy"}: code

```
@charset " "
```
