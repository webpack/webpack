## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,16|13,14|14,16]integer semicolon[16,17] ident[17,29] colon[29,30] dimension[30,33|30,31|31,33]integer semicolon[33,34] ident[34,47] colon[47,48] dimension[48,51|48,49|49,51]integer semicolon[51,52] ident[52,63] colon[63,64] dimension[64,67|64,65|65,67]integer semicolon[67,68] delim[68,69] colon[69,70] ident[70,75] left-curly-bracket[75,76] ident[76,81] colon[81,82] ident[82,85] right-curly-bracket[85,86] right-curly-bracket[86,87] end=87
```

## parses: tree

```
Stylesheet[0,87]
  rules: QualifiedRule[0,87] block[1,87]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="margin-top" name[2,12] value[13,16]
      value: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
    declarations[1]: Declaration[17,33] name="margin-right" name[17,29] value[30,33]
      value: Dimension[30,33] name="px" value=2 integer name[31,33] value[30,31]
    declarations[2]: Declaration[34,51] name="margin-bottom" name[34,47] value[48,51]
      value: Dimension[48,51] name="px" value=1 integer name[49,51] value[48,49]
    declarations[3]: Declaration[52,67] name="margin-left" name[52,63] value[64,67]
      value: Dimension[64,67] name="px" value=2 integer name[65,67] value[64,65]
    rules: QualifiedRule[68,86] block[75,86]
      prelude[0]: Delim[68,69] value="&"
      prelude[1]: Colon[69,70] value=":"
      prelude[2]: Ident[70,75] value="hover"
      declarations: Declaration[76,85] name="color" name[76,81] value[82,85]
        value: Ident[82,85] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  margin-top: 1px;
  margin-right: 2px;
  margin-bottom: 1px;
  margin-left: 2px;
  &:hover {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
a{margin:1px 2px;&:hover{color:red}}
```

## prints {"mode":"copy"}: code

```
a{margin-top:1px;margin-right:2px;margin-bottom:1px;margin-left:2px;&:hover{color:red}}
```
