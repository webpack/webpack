## tokenizes: tokens

```
delim[0,1] ident[1,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] at-keyword[6,12|7,12] whitespace[12,13] ident[13,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] delim[21,22] ident[22,24] whitespace[24,25] left-curly-bracket[25,26] right-curly-bracket[26,27] whitespace[27,28] right-curly-bracket[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[4,31]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,3] value="ab"
    prelude[2]: Whitespace[3,4] value=" "
    rules: AtRule[6,29] name="media" name[7,12] block[19,29]
      prelude[0]: Whitespace[12,13] value=" "
      prelude[1]: Ident[13,18] value="print"
      prelude[2]: Whitespace[18,19] value=" "
      rules: QualifiedRule[21,27] block[25,27]
        prelude[0]: Delim[21,22] value="."
        prelude[1]: Ident[22,24] value="cd"
        prelude[2]: Whitespace[24,25] value=" "
```

## prints {"mode":"beautify"}: code

```
.ab {
  @media print {
    .cd {
    }
  }
}

```

## prints {"mode":"copy"}: code

```
.ab { @media print { .cd {} } }
```
