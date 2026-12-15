## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,16|13,14|14,16]integer semicolon[16,17] ident[17,29] colon[29,30] dimension[30,33|30,31|31,33]integer semicolon[33,34] delim[34,35] colon[35,36] ident[36,41] left-curly-bracket[41,42] ident[42,47] colon[47,48] ident[48,51] right-curly-bracket[51,52] ident[52,65] colon[65,66] dimension[66,69|66,67|67,69]integer semicolon[69,70] ident[70,81] colon[81,82] dimension[82,85|82,83|83,85]integer right-curly-bracket[85,86] end=86
```

## parses: tree

```
Stylesheet[0,86]
  rules: QualifiedRule[0,86] block[1,86]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="margin-top" name[2,12] value[13,16]
      value: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
    declarations[1]: Declaration[17,33] name="margin-right" name[17,29] value[30,33]
      value: Dimension[30,33] name="px" value=2 integer name[31,33] value[30,31]
    declarations[2]: Declaration[52,69] name="margin-bottom" name[52,65] value[66,69]
      value: Dimension[66,69] name="px" value=1 integer name[67,69] value[66,67]
    declarations[3]: Declaration[70,85] name="margin-left" name[70,81] value[82,85]
      value: Dimension[82,85] name="px" value=2 integer name[83,85] value[82,83]
    rules: QualifiedRule[34,52] block[41,52]
      prelude[0]: Delim[34,35] value="&"
      prelude[1]: Colon[35,36] value=":"
      prelude[2]: Ident[36,41] value="hover"
      declarations: Declaration[42,51] name="color" name[42,47] value[48,51]
        value: Ident[48,51] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  margin-top: 1px;
  margin-right: 2px;
  &:hover {
    color: red;
  }
  margin-bottom: 1px;
  margin-left: 2px;
}

```

## prints {"mode":"minify"}: code

```
a{margin-top:1px;margin-right:2px;&:hover{color:red}margin-bottom:1px;margin-left:2px}
```

## prints {"mode":"copy"}: code

```
a{margin-top:1px;margin-right:2px;&:hover{color:red}margin-bottom:1px;margin-left:2px}
```
