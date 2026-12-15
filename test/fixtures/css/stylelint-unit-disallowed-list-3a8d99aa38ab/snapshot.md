## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,18] colon[18,19] whitespace[19,20] dimension[20,25|20,23|23,25]integer right-parenthesis[25,26] whitespace[26,27] left-curly-bracket[27,28] whitespace[28,29] comment[29,59|31,57|29,31]/* whitespace[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: AtRule[0,61] name="media" name[1,6] block[27,61]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,26] value="("
      value[0]: Ident[8,18] value="min-height"
      value[1]: Colon[18,19] value=":"
      value[2]: Whitespace[19,20] value=" "
      value[3]: Dimension[20,25] name="px" value=960 integer name[23,25] value[20,23]
    prelude[2]: Whitespace[26,27] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (min-height: 960px) {
  /* body { font-size: 13em } */
}

```

## prints {"mode":"copy"}: code

```
@media (min-height: 960px) { /* body { font-size: 13em } */ }
```
