## tokenizes: tokens

```
at-keyword[0,6|1,6] left-parenthesis[6,7] ident[7,16] colon[16,17] whitespace[17,18] dimension[18,23|18,20|20,23]integer right-parenthesis[23,24] whitespace[24,25] left-curly-bracket[25,26] whitespace[26,27] ident[27,30] whitespace[30,31] left-curly-bracket[31,32] right-curly-bracket[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: AtRule[0,35] name="media" name[1,6] block[25,35]
    prelude[0]: SimpleBlock[6,24] value="("
      value[0]: Ident[7,16] value="min-width"
      value[1]: Colon[16,17] value=":"
      value[2]: Whitespace[17,18] value=" "
      value[3]: Dimension[18,23] name="rem" value=10 integer name[20,23] value[18,20]
    prelude[1]: Whitespace[24,25] value=" "
    rules: QualifiedRule[27,33] block[31,33]
      prelude[0]: Ident[27,30] value="div"
      prelude[1]: Whitespace[30,31] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (min-width: 10rem) {
  div {
  }
}

```

## prints {"mode":"copy"}: code

```
@media(min-width: 10rem) { div {} }
```
