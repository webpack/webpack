## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] ident[15,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] delim[20,21] whitespace[21,22] delim[22,23] whitespace[23,24] delim[24,25] ident[25,27] comma[27,28] whitespace[28,29] delim[29,30] ident[30,32] delim[32,33] ident[33,35] whitespace[35,36] left-curly-bracket[36,37] whitespace[37,38] delim[38,39] ident[39,41] whitespace[41,42] left-curly-bracket[42,43] right-curly-bracket[43,44] whitespace[44,45] right-curly-bracket[45,46] whitespace[46,47] right-curly-bracket[47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: AtRule[0,50] name="media" name[1,6] block[13,50]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    prelude[2]: Whitespace[12,13] value=" "
    rules: QualifiedRule[15,48] block[18,48]
      prelude[0]: Ident[15,17] value="li"
      prelude[1]: Whitespace[17,18] value=" "
      rules: QualifiedRule[20,46] block[36,46]
        prelude[0]: Delim[20,21] value="&"
        prelude[1]: Whitespace[21,22] value=" "
        prelude[2]: Delim[22,23] value="+"
        prelude[3]: Whitespace[23,24] value=" "
        prelude[4]: Delim[24,25] value="."
        prelude[5]: Ident[25,27] value="ab"
        prelude[6]: Comma[27,28] value=","
        prelude[7]: Whitespace[28,29] value=" "
        prelude[8]: Delim[29,30] value="."
        prelude[9]: Ident[30,32] value="ef"
        prelude[10]: Delim[32,33] value="."
        prelude[11]: Ident[33,35] value="ef"
        prelude[12]: Whitespace[35,36] value=" "
        rules: QualifiedRule[38,44] block[42,44]
          prelude[0]: Delim[38,39] value="."
          prelude[1]: Ident[39,41] value="cd"
          prelude[2]: Whitespace[41,42] value=" "
```

## prints {"mode":"beautify"}: code

```
@media print {
  li {
    & + .ab,
    .ef.ef {
      .cd {
      }
    }
  }
}

```

## prints {"mode":"copy"}: code

```
@media print { li { & + .ab, .ef.ef { .cd {} } } }
```
