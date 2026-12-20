## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,10|5,10] whitespace[10,11] ident[11,17] whitespace[17,18] ident[18,21] whitespace[21,22] left-parenthesis[22,23] ident[23,32] colon[32,33] whitespace[33,34] dimension[34,39|34,37|37,39]integer right-parenthesis[39,40] whitespace[40,41] left-curly-bracket[41,42] whitespace[42,43] right-curly-bracket[43,44] whitespace[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[2,46]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[4,44] name="media" name[5,10] block[41,44]
      prelude[0]: Whitespace[10,11] value=" "
      prelude[1]: Ident[11,17] value="screen"
      prelude[2]: Whitespace[17,18] value=" "
      prelude[3]: Ident[18,21] value="and"
      prelude[4]: Whitespace[21,22] value=" "
      prelude[5]: SimpleBlock[22,40] value="("
        value[0]: Ident[23,32] value="max-width"
        value[1]: Colon[32,33] value=":"
        value[2]: Whitespace[33,34] value=" "
        value[3]: Dimension[34,39] name="px" value=500 integer name[37,39] value[34,37]
      prelude[6]: Whitespace[40,41] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  @media screen and (max-width: 500px) {
  }
}

```

## prints {"mode":"copy"}: code

```
a { @media screen and (max-width: 500px) { } }
```
