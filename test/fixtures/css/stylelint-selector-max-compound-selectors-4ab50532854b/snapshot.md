## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] delim[15,16] ident[16,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] delim[21,22] ident[22,24] whitespace[24,25] left-curly-bracket[25,26] right-curly-bracket[26,27] whitespace[27,28] right-curly-bracket[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: AtRule[0,31] name="media" name[1,6] block[13,31]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    prelude[2]: Whitespace[12,13] value=" "
    rules: QualifiedRule[15,29] block[19,29]
      prelude[0]: Delim[15,16] value="."
      prelude[1]: Ident[16,18] value="cd"
      prelude[2]: Whitespace[18,19] value=" "
      rules: QualifiedRule[21,27] block[25,27]
        prelude[0]: Delim[21,22] value="."
        prelude[1]: Ident[22,24] value="de"
        prelude[2]: Whitespace[24,25] value=" "
```

## prints {"mode":"beautify"}: code

```
@media print {
  .cd {
    .de {
    }
  }
}

```

## prints {"mode":"copy"}: code

```
@media print { .cd { .de {} } }
```
