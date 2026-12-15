## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] whitespace[17,18] delim[18,19] delim[19,20] whitespace[20,21] dimension[21,25|21,23|23,25]integer right-parenthesis[25,26] whitespace[26,27] left-curly-bracket[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: AtRule[0,30] name="media" name[1,6] block[27,30]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,26] value="("
      value[0]: Ident[8,17] value="max-width"
      value[1]: Whitespace[17,18] value=" "
      value[2]: Delim[18,19] value="<"
      value[3]: Delim[19,20] value="="
      value[4]: Whitespace[20,21] value=" "
      value[5]: Dimension[21,25] name="em" value=50 integer name[23,25] value[21,23]
    prelude[2]: Whitespace[26,27] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (max-width <= 50em) {
}

```

## prints {"mode":"copy"}: code

```
@media (max-width <= 50em) { }
```
