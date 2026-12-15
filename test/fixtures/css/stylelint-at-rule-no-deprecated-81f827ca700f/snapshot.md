## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-parenthesis[11,12] ident[12,21] colon[21,22] whitespace[22,23] dimension[23,28|23,26|26,28]integer right-parenthesis[28,29] whitespace[29,30] left-curly-bracket[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: AtRule[0,32] name="CONTAINER" name[1,10] block[30,32]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: SimpleBlock[11,29] value="("
      value[0]: Ident[12,21] value="min-width"
      value[1]: Colon[21,22] value=":"
      value[2]: Whitespace[22,23] value=" "
      value[3]: Dimension[23,28] name="px" value=500 integer name[26,28] value[23,26]
    prelude[2]: Whitespace[29,30] value=" "
```

## prints {"mode":"beautify"}: code

```
@container (min-width: 500px) {
}

```

## prints {"mode":"copy"}: code

```
@CONTAINER (min-width: 500px) {}
```
