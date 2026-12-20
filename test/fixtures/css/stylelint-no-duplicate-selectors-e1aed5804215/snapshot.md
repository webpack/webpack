## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,5] at-keyword[5,11|6,11] whitespace[11,12] ident[12,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] ident[20,21] whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
  rules[1]: AtRule[5,26] name="media" name[6,11] block[18,26]
    prelude[0]: Whitespace[11,12] value=" "
    prelude[1]: Ident[12,17] value="print"
    prelude[2]: Whitespace[17,18] value=" "
    rules: QualifiedRule[20,24] block[22,24]
      prelude[0]: Ident[20,21] value="a"
      prelude[1]: Whitespace[21,22] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
}
@media print {
  a {
  }
}

```

## prints {"mode":"copy"}: code

```
a {}
@media print { a {} }
```
