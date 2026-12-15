## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] ident[15,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] comment[19,28|21,26|19,21]/* whitespace[28,29] right-curly-bracket[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: AtRule[0,32] name="media" name[1,6] block[13,32]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    prelude[2]: Whitespace[12,13] value=" "
    rules: QualifiedRule[15,30] block[17,30]
      prelude[0]: Ident[15,16] value="a"
      prelude[1]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
@media print {
  a {
    /* foo */
  }
}

```

## prints {"mode":"copy"}: code

```
@media print { a { /* foo */ } }
```
