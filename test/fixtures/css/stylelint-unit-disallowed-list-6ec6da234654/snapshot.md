## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] colon[13,14] whitespace[14,15] percentage[15,19|15,18]integer right-parenthesis[19,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] comment[23,53|25,51|23,25]/* whitespace[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: AtRule[0,55] name="media" name[1,6] block[21,55]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,20] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Colon[13,14] value=":"
      value[2]: Whitespace[14,15] value=" "
      value[3]: Percentage[15,19] value=960 integer value[15,18]
    prelude[2]: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (width: 960%) {
  /* body { font-size: 13em } */
}

```

## prints {"mode":"copy"}: code

```
@media (width: 960%) { /* body { font-size: 13em } */ }
```
