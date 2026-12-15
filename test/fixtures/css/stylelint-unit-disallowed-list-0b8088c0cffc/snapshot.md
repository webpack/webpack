## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] whitespace[18,19] percentage[19,23|19,22]integer right-parenthesis[23,24] whitespace[24,25] left-curly-bracket[25,26] whitespace[26,27] comment[27,57|29,55|27,29]/* whitespace[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: AtRule[0,59] name="media" name[1,6] block[25,59]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,24] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Whitespace[18,19] value=" "
      value[3]: Percentage[19,23] value=960 integer value[19,22]
    prelude[2]: Whitespace[24,25] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (min-width: 960%) {
  /* body { font-size: 13em } */
}

```

## prints {"mode":"copy"}: code

```
@media (min-width: 960%) { /* body { font-size: 13em } */ }
```
