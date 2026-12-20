## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] whitespace[18,19] dimension[19,27|19,25|25,27]number right-parenthesis[27,28] whitespace[28,29] left-curly-bracket[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: AtRule[0,31] name="media" name[1,6] block[29,31]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,28] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Whitespace[18,19] value=" "
      value[3]: Dimension[19,27] name="px" value=320.01 name[25,27] value[19,25]
    prelude[2]: Whitespace[28,29] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (min-width: 320.01px) {
}

```

## prints {"mode":"copy"}: code

```
@media (min-width: 320.01px) {}
```
