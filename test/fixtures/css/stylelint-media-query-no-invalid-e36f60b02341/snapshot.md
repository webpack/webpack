## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,16] whitespace[16,17] left-parenthesis[17,18] ident[18,27] whitespace[27,28] delim[28,29] whitespace[29,30] dimension[30,35|30,33|33,35]integer right-parenthesis[35,36] whitespace[36,37] left-curly-bracket[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: AtRule[0,39] name="media" name[1,6] block[37,39]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,16] value="or"
    prelude[4]: Whitespace[16,17] value=" "
    prelude[5]: SimpleBlock[17,36] value="("
      value[0]: Ident[18,27] value="min-width"
      value[1]: Whitespace[27,28] value=" "
      value[2]: Delim[28,29] value=">"
      value[3]: Whitespace[29,30] value=" "
      value[4]: Dimension[30,35] name="px" value=500 integer name[33,35] value[30,33]
    prelude[6]: Whitespace[36,37] value=" "
```

## prints {"mode":"beautify"}: code

```
@media screen or (min-width > 500px) {
}

```

## prints {"mode":"copy"}: code

```
@media screen or (min-width > 500px) {}
```
