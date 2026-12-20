## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,15] at-keyword[15,23|16,23] whitespace[23,24] string[24,31|25,30] semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: AtRule[0,34] name="media" name[1,6] block[11,34]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    prelude[2]: Whitespace[10,11] value=" "
    rules: AtRule[15,31] name="charset" name[16,23]
      prelude[0]: Whitespace[23,24] value=" "
      prelude[1]: String[24,31] value="utf-8" value[25,30]
```

## prints {"mode":"beautify"}: code

```
@media all {
  @charset "utf-8";
}

```

## prints {"mode":"copy"}: code

```
@media all {
  @charset "utf-8";
}
```
