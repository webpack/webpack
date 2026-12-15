## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] delim[15,16] ident[16,18] delim[18,19] ident[19,21] whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: AtRule[0,26] name="media" name[1,6] block[13,26]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    prelude[2]: Whitespace[12,13] value=" "
    rules: QualifiedRule[15,24] block[22,24]
      prelude[0]: Delim[15,16] value="."
      prelude[1]: Ident[16,18] value="ab"
      prelude[2]: Delim[18,19] value="."
      prelude[3]: Ident[19,21] value="cd"
      prelude[4]: Whitespace[21,22] value=" "
```

## prints {"mode":"beautify"}: code

```
@media print {
  .ab.cd {
  }
}

```

## prints {"mode":"copy"}: code

```
@media print { .ab.cd {} }
```
