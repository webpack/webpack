## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] ident[15,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] ident[19,20] whitespace[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] whitespace[23,24] right-curly-bracket[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: AtRule[0,27] name="media" name[1,6] block[13,27]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    prelude[2]: Whitespace[12,13] value=" "
    rules: QualifiedRule[15,25] block[17,25]
      prelude[0]: Ident[15,16] value="a"
      prelude[1]: Whitespace[16,17] value=" "
      rules: QualifiedRule[19,23] block[21,23]
        prelude[0]: Ident[19,20] value="b"
        prelude[1]: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
@media print {
  a {
    b {
    }
  }
}

```

## prints {"mode":"copy"}: code

```
@media print { a { b {} } }
```
