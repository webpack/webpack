## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] comment[19,34|21,32|19,21]/* ident[34,43] colon[43,44] whitespace[44,45] dimension[45,49|45,47|47,49]integer right-parenthesis[49,50] whitespace[50,51] left-curly-bracket[51,52] whitespace[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: AtRule[0,54] name="media" name[1,6] block[51,54]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,50] value="("
      value[0]: Ident[34,43] value="min-width"
      value[1]: Colon[43,44] value=":"
      value[2]: Whitespace[44,45] value=" "
      value[3]: Dimension[45,49] name="em" value=50 integer name[47,49] value[45,47]
    prelude[6]: Whitespace[50,51] value=" "
```

## prints {"mode":"beautify"}: code

```
@media screen and (/* a comment */min-width: 50em) {
}

```

## prints {"mode":"copy"}: code

```
@media screen and (/* a comment */min-width: 50em) { }
```
