## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-parenthesis[15,16] whitespace[16,17] left-parenthesis[17,18] whitespace[18,19] ident[19,20] whitespace[20,21] colon[21,22] whitespace[22,23] dimension[23,28|23,26|26,28]integer right-parenthesis[28,29] whitespace[29,30] ident[30,33] whitespace[33,34] left-parenthesis[34,35] whitespace[35,36] ident[36,39] whitespace[39,40] left-parenthesis[40,41] whitespace[41,42] ident[42,43] whitespace[43,44] colon[44,45] whitespace[45,46] dimension[46,51|46,49|49,51]integer right-parenthesis[51,52] whitespace[52,53] right-parenthesis[53,54] whitespace[54,55] right-parenthesis[55,56] whitespace[56,57] left-curly-bracket[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: AtRule[0,59] name="container" name[1,10] block[57,59]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="not"
    prelude[2]: Whitespace[14,15] value=" "
    prelude[3]: SimpleBlock[15,56] value="("
      value[0]: Whitespace[16,17] value=" "
      value[1]: SimpleBlock[17,29] value="("
        value[0]: Whitespace[18,19] value=" "
        value[1]: Ident[19,20] value="a"
        value[2]: Whitespace[20,21] value=" "
        value[3]: Colon[21,22] value=":"
        value[4]: Whitespace[22,23] value=" "
        value[5]: Dimension[23,28] name="px" value=500 integer name[26,28] value[23,26]
      value[2]: Whitespace[29,30] value=" "
      value[3]: Ident[30,33] value="and"
      value[4]: Whitespace[33,34] value=" "
      value[5]: SimpleBlock[34,54] value="("
        value[0]: Whitespace[35,36] value=" "
        value[1]: Ident[36,39] value="not"
        value[2]: Whitespace[39,40] value=" "
        value[3]: SimpleBlock[40,52] value="("
          value[0]: Whitespace[41,42] value=" "
          value[1]: Ident[42,43] value="b"
          value[2]: Whitespace[43,44] value=" "
          value[3]: Colon[44,45] value=":"
          value[4]: Whitespace[45,46] value=" "
          value[5]: Dimension[46,51] name="px" value=500 integer name[49,51] value[46,49]
        value[4]: Whitespace[52,53] value=" "
      value[6]: Whitespace[54,55] value=" "
    prelude[4]: Whitespace[56,57] value=" "
```

## prints {"mode":"beautify"}: code

```
@container not (( a : 500px) and ( not ( b : 500px) )) {
}

```

## prints {"mode":"copy"}: code

```
@container not ( ( a : 500px) and ( not ( b : 500px) ) ) {}
```
