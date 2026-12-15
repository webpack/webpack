## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] colon[13,14] whitespace[14,15] dimension[15,20|15,18|18,20]integer right-parenthesis[20,21] whitespace[21,22] left-curly-bracket[22,23] whitespace[23,24] comment[24,54|26,52|24,26]/* whitespace[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: AtRule[0,56] name="media" name[1,6] block[22,56]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,21] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Colon[13,14] value=":"
      value[2]: Whitespace[14,15] value=" "
      value[3]: Dimension[15,20] name="px" value=960 integer name[18,20] value[15,18]
    prelude[2]: Whitespace[21,22] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (width: 960px) {
  /* body { font-size: 13em } */
}

```

## prints {"mode":"copy"}: code

```
@media (width: 960px) { /* body { font-size: 13em } */ }
```
