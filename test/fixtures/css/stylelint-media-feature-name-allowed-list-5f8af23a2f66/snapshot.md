## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,16] whitespace[16,17] delim[17,18] delim[18,19] whitespace[19,20] dimension[20,24|20,22|22,24]integer right-parenthesis[24,25] whitespace[25,26] left-curly-bracket[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: AtRule[0,29] name="media" name[1,6] block[26,29]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,25] value="("
      value[0]: Ident[8,16] value="my-width"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Delim[17,18] value=">"
      value[3]: Delim[18,19] value="="
      value[4]: Whitespace[19,20] value=" "
      value[5]: Dimension[20,24] name="em" value=50 integer name[22,24] value[20,22]
    prelude[2]: Whitespace[25,26] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (my-width >= 50em) {
}

```

## prints {"mode":"copy"}: code

```
@media (my-width >= 50em) { }
```
