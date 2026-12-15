## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,16|13,14|14,16]integer semicolon[16,17] ident[17,29] colon[29,30] dimension[30,33|30,31|31,33]integer semicolon[33,34] ident[34,47] colon[47,48] dimension[48,51|48,49|49,51]integer semicolon[51,52] ident[52,63] colon[63,64] dimension[64,67|64,65|65,67]integer semicolon[67,68] ident[68,79] colon[79,80] dimension[80,83|80,81|81,83]integer semicolon[83,84] delim[84,85] colon[85,86] ident[86,91] left-curly-bracket[91,92] ident[92,93] colon[93,94] number[94,95]integer right-curly-bracket[95,96] ident[96,109] colon[109,110] dimension[110,113|110,111|111,113]integer semicolon[113,114] ident[114,128] colon[128,129] dimension[129,132|129,130|130,132]integer semicolon[132,133] ident[133,145] colon[145,146] dimension[146,149|146,147|147,149]integer right-curly-bracket[149,150] end=150
```

## parses: tree

```
Stylesheet[0,150]
  rules: QualifiedRule[0,150] block[1,150]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="margin-top" name[2,12] value[13,16]
      value: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
    declarations[1]: Declaration[17,33] name="margin-right" name[17,29] value[30,33]
      value: Dimension[30,33] name="px" value=2 integer name[31,33] value[30,31]
    declarations[2]: Declaration[34,51] name="margin-bottom" name[34,47] value[48,51]
      value: Dimension[48,51] name="px" value=1 integer name[49,51] value[48,49]
    declarations[3]: Declaration[52,67] name="margin-left" name[52,63] value[64,67]
      value: Dimension[64,67] name="px" value=2 integer name[65,67] value[64,65]
    declarations[4]: Declaration[68,83] name="padding-top" name[68,79] value[80,83]
      value: Dimension[80,83] name="px" value=1 integer name[81,83] value[80,81]
    declarations[5]: Declaration[96,113] name="padding-right" name[96,109] value[110,113]
      value: Dimension[110,113] name="px" value=2 integer name[111,113] value[110,111]
    declarations[6]: Declaration[114,132] name="padding-bottom" name[114,128] value[129,132]
      value: Dimension[129,132] name="px" value=1 integer name[130,132] value[129,130]
    declarations[7]: Declaration[133,149] name="padding-left" name[133,145] value[146,149]
      value: Dimension[146,149] name="px" value=2 integer name[147,149] value[146,147]
    rules: QualifiedRule[84,96] block[91,96]
      prelude[0]: Delim[84,85] value="&"
      prelude[1]: Colon[85,86] value=":"
      prelude[2]: Ident[86,91] value="hover"
      declarations: Declaration[92,95] name="x" name[92,93] value[94,95]
        value: Number[94,95] value=1 integer value[94,95]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-top: 1px;
  margin-right: 2px;
  margin-bottom: 1px;
  margin-left: 2px;
  padding-top: 1px;
  &:hover {
    x: 1;
  }
  padding-right: 2px;
  padding-bottom: 1px;
  padding-left: 2px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:1px 2px;padding-top:1px;&:hover{x:1}padding-right:2px;padding-bottom:1px;padding-left:2px}
```

## prints {"mode":"copy"}: code

```
a{margin-top:1px;margin-right:2px;margin-bottom:1px;margin-left:2px;padding-top:1px;&:hover{x:1}padding-right:2px;padding-bottom:1px;padding-left:2px}
```
