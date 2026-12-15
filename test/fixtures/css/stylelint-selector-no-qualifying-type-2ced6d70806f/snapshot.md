## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] whitespace[18,19] dimension[19,24|19,22|22,24]integer right-parenthesis[24,25] whitespace[25,26] left-curly-bracket[26,27] whitespace[27,28] ident[28,30] delim[30,31] ident[31,35] whitespace[35,36] left-curly-bracket[36,37] right-curly-bracket[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: AtRule[0,40] name="media" name[1,6] block[26,40]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,25] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Whitespace[18,19] value=" "
      value[3]: Dimension[19,24] name="px" value=700 integer name[22,24] value[19,22]
    prelude[2]: Whitespace[25,26] value=" "
    rules: QualifiedRule[28,38] block[36,38]
      prelude[0]: Ident[28,30] value="ul"
      prelude[1]: Delim[30,31] value="."
      prelude[2]: Ident[31,35] value="list"
      prelude[3]: Whitespace[35,36] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (min-width: 700px) {
  ul.list {
  }
}

```

## prints {"mode":"copy"}: code

```
@media (min-width: 700px) { ul.list {} }
```
