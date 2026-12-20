## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] ident[15,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] whitespace[19,20] ident[20,21] whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: AtRule[0,26] name="media" name[1,6] block[13,26]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    prelude[2]: Whitespace[12,13] value=" "
    rules[0]: QualifiedRule[15,19] block[17,19]
      prelude[0]: Ident[15,16] value="a"
      prelude[1]: Whitespace[16,17] value=" "
    rules[1]: QualifiedRule[20,24] block[22,24]
      prelude[0]: Ident[20,21] value="b"
      prelude[1]: Whitespace[21,22] value=" "
```

## prints {"mode":"beautify"}: code

```
@media print {
  a {
  }
  b {
  }
}

```

## prints {"mode":"copy"}: code

```
@media print { a {} b {} }
```
