## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] whitespace[11,12] ident[12,18] whitespace[18,19] ident[19,22] whitespace[22,23] left-parenthesis[23,24] ident[24,33] colon[33,34] whitespace[34,35] dimension[35,39|35,37|37,39]integer right-parenthesis[39,40] whitespace[40,41] left-curly-bracket[41,42] whitespace[42,43] ident[43,44] whitespace[44,45] left-curly-bracket[45,46] right-curly-bracket[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: AtRule[0,49] name="media" name[1,6] block[41,49]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="only"
    prelude[2]: Whitespace[11,12] value=" "
    prelude[3]: Ident[12,18] value="screen"
    prelude[4]: Whitespace[18,19] value=" "
    prelude[5]: Ident[19,22] value="and"
    prelude[6]: Whitespace[22,23] value=" "
    prelude[7]: SimpleBlock[23,40] value="("
      value[0]: Ident[24,33] value="min-width"
      value[1]: Colon[33,34] value=":"
      value[2]: Whitespace[34,35] value=" "
      value[3]: Dimension[35,39] name="em" value=35 integer name[37,39] value[35,37]
    prelude[8]: Whitespace[40,41] value=" "
    rules: QualifiedRule[43,47] block[45,47]
      prelude[0]: Ident[43,44] value="a"
      prelude[1]: Whitespace[44,45] value=" "
```

## prints {"mode":"beautify"}: code

```
@media only screen and (min-width: 35em) {
  a {
  }
}

```

## prints {"mode":"copy"}: code

```
@media only screen and (min-width: 35em) { a {} }
```
