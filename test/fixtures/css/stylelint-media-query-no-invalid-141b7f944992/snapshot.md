## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] whitespace[17,18] delim[18,19] whitespace[19,20] dimension[20,25|20,23|23,25]integer right-parenthesis[25,26] whitespace[26,27] left-curly-bracket[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: AtRule[0,29] name="media" name[1,6] block[27,29]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,26] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Whitespace[17,18] value=" "
      value[2]: Delim[18,19] value="<"
      value[3]: Whitespace[19,20] value=" "
      value[4]: Dimension[20,25] name="px" value=500 integer name[23,25] value[20,23]
    prelude[2]: Whitespace[26,27] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (min-width < 500px) {
}

```

## prints {"mode":"copy"}: code

```
@media (min-width < 500px) {}
```
