## tokenizes: tokens

```
delim[0,1] ident[1,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] at-keyword[6,12|7,12] whitespace[12,13] ident[13,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] delim[21,22] ident[22,24] whitespace[24,25] left-curly-bracket[25,26] whitespace[26,27] delim[27,28] whitespace[28,29] delim[29,30] whitespace[30,31] delim[31,32] ident[32,34] whitespace[34,35] left-curly-bracket[35,36] right-curly-bracket[36,37] whitespace[37,38] right-curly-bracket[38,39] whitespace[39,40] right-curly-bracket[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[4,43]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,3] value="cd"
    prelude[2]: Whitespace[3,4] value=" "
    rules: AtRule[6,41] name="media" name[7,12] block[19,41]
      prelude[0]: Whitespace[12,13] value=" "
      prelude[1]: Ident[13,18] value="print"
      prelude[2]: Whitespace[18,19] value=" "
      rules: QualifiedRule[21,39] block[25,39]
        prelude[0]: Delim[21,22] value="."
        prelude[1]: Ident[22,24] value="de"
        prelude[2]: Whitespace[24,25] value=" "
        rules: QualifiedRule[27,37] block[35,37]
          prelude[0]: Delim[27,28] value="&"
          prelude[1]: Whitespace[28,29] value=" "
          prelude[2]: Delim[29,30] value="+"
          prelude[3]: Whitespace[30,31] value=" "
          prelude[4]: Delim[31,32] value="."
          prelude[5]: Ident[32,34] value="fg"
          prelude[6]: Whitespace[34,35] value=" "
```

## prints {"mode":"beautify"}: code

```
.cd {
  @media print {
    .de {
      & + .fg {
      }
    }
  }
}

```

## prints {"mode":"copy"}: code

```
.cd { @media print { .de { & + .fg {} } } }
```
