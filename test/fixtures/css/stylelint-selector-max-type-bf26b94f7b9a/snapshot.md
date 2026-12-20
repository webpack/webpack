## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] whitespace[19,20] ident[20,24] right-parenthesis[24,25] whitespace[25,26] left-curly-bracket[26,27] whitespace[27,28] at-keyword[28,34|29,34] whitespace[34,35] left-parenthesis[35,36] ident[36,45] colon[45,46] whitespace[46,47] dimension[47,52|47,49|49,52]integer right-parenthesis[52,53] whitespace[53,54] left-curly-bracket[54,55] whitespace[55,56] ident[56,59] whitespace[59,60] left-curly-bracket[60,61] right-curly-bracket[61,62] whitespace[62,63] right-curly-bracket[63,64] whitespace[64,65] right-curly-bracket[65,66] end=66
```

## parses: tree

```
Stylesheet[0,66]
  rules: AtRule[0,66] name="supports" name[1,9] block[26,66]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,25] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Whitespace[19,20] value=" "
      value[3]: Ident[20,24] value="grid"
    prelude[2]: Whitespace[25,26] value=" "
    rules: AtRule[28,64] name="media" name[29,34] block[54,64]
      prelude[0]: Whitespace[34,35] value=" "
      prelude[1]: SimpleBlock[35,53] value="("
        value[0]: Ident[36,45] value="min-width"
        value[1]: Colon[45,46] value=":"
        value[2]: Whitespace[46,47] value=" "
        value[3]: Dimension[47,52] name="rem" value=10 integer name[49,52] value[47,49]
      prelude[2]: Whitespace[53,54] value=" "
      rules: QualifiedRule[56,62] block[60,62]
        prelude[0]: Ident[56,59] value="div"
        prelude[1]: Whitespace[59,60] value=" "
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) {
  @media (min-width: 10rem) {
    div {
    }
  }
}

```

## prints {"mode":"copy"}: code

```
@supports (display: grid) { @media (min-width: 10rem) { div {} } }
```
