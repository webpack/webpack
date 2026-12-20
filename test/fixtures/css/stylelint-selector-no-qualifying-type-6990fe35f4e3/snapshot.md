## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] whitespace[18,19] dimension[19,24|19,22|22,24]integer right-parenthesis[24,25] whitespace[25,26] left-curly-bracket[26,27] whitespace[27,28] ident[28,29] left-square-bracket[29,30] ident[30,34] delim[34,35] string[35,42|36,41] right-square-bracket[42,43] whitespace[43,44] left-curly-bracket[44,45] right-curly-bracket[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: AtRule[0,48] name="media" name[1,6] block[26,48]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,25] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Whitespace[18,19] value=" "
      value[3]: Dimension[19,24] name="px" value=700 integer name[22,24] value[19,22]
    prelude[2]: Whitespace[25,26] value=" "
    rules: QualifiedRule[28,46] block[44,46]
      prelude[0]: Ident[28,29] value="a"
      prelude[1]: SimpleBlock[29,43] value="["
        value[0]: Ident[30,34] value="href"
        value[1]: Delim[34,35] value="="
        value[2]: String[35,42] value="place" value[36,41]
      prelude[2]: Whitespace[43,44] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (min-width: 700px) {
  a[href="place"] {
  }
}

```

## prints {"mode":"copy"}: code

```
@media (min-width: 700px) { a[href='place'] {} }
```
