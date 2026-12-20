## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] delim[6,7] whitespace[7,8] delim[8,9] whitespace[9,10] ident[10,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] delim[14,15] left-square-bracket[15,16] ident[16,25] right-square-bracket[25,26] whitespace[26,27] left-curly-bracket[27,28] right-curly-bracket[28,29] whitespace[29,30] right-curly-bracket[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[4,33]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    rules: QualifiedRule[6,31] block[12,31]
      prelude[0]: Delim[6,7] value="&"
      prelude[1]: Whitespace[7,8] value=" "
      prelude[2]: Delim[8,9] value=">"
      prelude[3]: Whitespace[9,10] value=" "
      prelude[4]: Ident[10,11] value="a"
      prelude[5]: Whitespace[11,12] value=" "
      rules: QualifiedRule[14,29] block[27,29]
        prelude[0]: Delim[14,15] value="&"
        prelude[1]: SimpleBlock[15,26] value="["
          value: Ident[16,25] value="attribute"
        prelude[2]: Whitespace[26,27] value=" "
```

## prints {"mode":"beautify"}: code

```
div {
  & > a {
    &[attribute] {
    }
  }
}

```

## prints {"mode":"copy"}: code

```
div { & > a { &[attribute] {} } }
```
