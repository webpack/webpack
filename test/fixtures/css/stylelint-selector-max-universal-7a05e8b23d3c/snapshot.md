## tokenizes: tokens

```
delim[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,10|5,10] whitespace[10,11] ident[11,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] delim[19,20] whitespace[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] whitespace[23,24] right-curly-bracket[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Delim[0,1] value="*"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[4,25] name="media" name[5,10] block[17,25]
      prelude[0]: Whitespace[10,11] value=" "
      prelude[1]: Ident[11,16] value="print"
      prelude[2]: Whitespace[16,17] value=" "
      rules: QualifiedRule[19,23] block[21,23]
        prelude[0]: Delim[19,20] value="*"
        prelude[1]: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
* {
  @media print {
    * {
    }
  }
}

```

## prints {"mode":"copy"}: code

```
* { @media print { * {} } }
```
