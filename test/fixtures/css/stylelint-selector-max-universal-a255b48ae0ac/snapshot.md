## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] delim[15,16] whitespace[16,17] delim[17,18] whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: AtRule[0,23] name="media" name[1,6] block[13,23]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    prelude[2]: Whitespace[12,13] value=" "
    rules: QualifiedRule[15,21] block[19,21]
      prelude[0]: Delim[15,16] value="*"
      prelude[1]: Whitespace[16,17] value=" "
      prelude[2]: Delim[17,18] value="*"
      prelude[3]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
@media print {
  * * {
  }
}

```

## prints {"mode":"copy"}: code

```
@media print { * * {} }
```
