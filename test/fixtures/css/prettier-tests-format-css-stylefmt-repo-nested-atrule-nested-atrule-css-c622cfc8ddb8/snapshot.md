## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] whitespace[18,19] dimension[19,24|19,22|22,24]integer right-parenthesis[24,25] left-curly-bracket[25,26] at-keyword[26,32|27,32] whitespace[32,33] left-parenthesis[33,34] ident[34,43] colon[43,44] whitespace[44,45] dimension[45,51|45,49|49,51]integer right-parenthesis[51,52] whitespace[52,53] left-curly-bracket[53,54] whitespace[54,55] delim[55,56] ident[56,65] whitespace[65,67] left-curly-bracket[67,68] ident[68,76] colon[76,77] whitespace[77,78] ident[78,86] whitespace[86,91] right-curly-bracket[91,92] right-curly-bracket[92,93] whitespace[93,94] right-curly-bracket[94,95] whitespace[95,96] end=96
```

## parses: tree

```
Stylesheet[0,96]
  rules: AtRule[0,95] name="media" name[1,6] block[25,95]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,25] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Whitespace[18,19] value=" "
      value[3]: Dimension[19,24] name="px" value=992 integer name[22,24] value[19,22]
    rules: AtRule[26,93] name="media" name[27,32] block[53,93]
      prelude[0]: Whitespace[32,33] value=" "
      prelude[1]: SimpleBlock[33,52] value="("
        value[0]: Ident[34,43] value="max-width"
        value[1]: Colon[43,44] value=":"
        value[2]: Whitespace[44,45] value=" "
        value[3]: Dimension[45,51] name="px" value=1200 integer name[49,51] value[45,49]
      prelude[2]: Whitespace[52,53] value=" "
      rules: QualifiedRule[55,92] block[67,92]
        prelude[0]: Delim[55,56] value="."
        prelude[1]: Ident[56,65] value="container"
        prelude[2]: Whitespace[65,67] value="\n\n"
        declarations: Declaration[68,91] name="position" name[68,76] value[78,86]
          value: Ident[78,86] value="absolute"
```

## prints {"mode":"beautify"}: code

```
@media (min-width: 992px) {
  @media (max-width: 1200px) {
    .container {
      position: absolute;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=992px){@media (width<=1200px){.container{position:absolute}}}
```

## prints {"mode":"copy"}: code

```
@media (min-width: 992px){@media (max-width: 1200px) {
.container

{position: absolute
    }}
}

```
