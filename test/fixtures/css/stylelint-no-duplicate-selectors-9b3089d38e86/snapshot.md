## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,5] at-keyword[5,11|6,11] whitespace[11,12] ident[12,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] ident[20,21] whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] whitespace[24,25] ident[25,26] whitespace[26,27] left-curly-bracket[27,28] right-curly-bracket[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
  rules[1]: AtRule[5,31] name="media" name[6,11] block[18,31]
    prelude[0]: Whitespace[11,12] value=" "
    prelude[1]: Ident[12,17] value="print"
    prelude[2]: Whitespace[17,18] value=" "
    rules[0]: QualifiedRule[20,24] block[22,24]
      prelude[0]: Ident[20,21] value="a"
      prelude[1]: Whitespace[21,22] value=" "
    rules[1]: QualifiedRule[25,29] block[27,29]
      prelude[0]: Ident[25,26] value="a"
      prelude[1]: Whitespace[26,27] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
}
@media print {
  a {
  }
  a {
  }
}

```

## prints {"mode":"copy"}: code

```
a {}
@media print { a {} a {} }
```
