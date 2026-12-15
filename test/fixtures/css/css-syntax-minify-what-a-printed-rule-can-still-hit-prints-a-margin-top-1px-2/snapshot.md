## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,16|13,14|14,16]integer semicolon[16,17] ident[17,29] colon[29,30] dimension[30,33|30,31|31,33]integer semicolon[33,34] ident[34,45] colon[45,46] dimension[46,49|46,47|47,49]integer semicolon[49,50] ident[50,63] colon[63,64] dimension[64,67|64,65|65,67]integer right-curly-bracket[67,68] ident[68,69] left-curly-bracket[69,70] ident[70,83] colon[83,84] dimension[84,87|84,85|85,87]integer semicolon[87,88] ident[88,99] colon[99,100] dimension[100,103|100,101|101,103]integer semicolon[103,104] ident[104,118] colon[118,119] dimension[119,122|119,120|120,122]integer semicolon[122,123] ident[123,135] colon[135,136] dimension[136,139|136,137|137,139]integer right-curly-bracket[139,140] end=140
```

## parses: tree

```
Stylesheet[0,140]
  rules[0]: QualifiedRule[0,68] block[1,68]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="margin-top" name[2,12] value[13,16]
      value: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
    declarations[1]: Declaration[17,33] name="margin-right" name[17,29] value[30,33]
      value: Dimension[30,33] name="px" value=1 integer name[31,33] value[30,31]
    declarations[2]: Declaration[34,49] name="padding-top" name[34,45] value[46,49]
      value: Dimension[46,49] name="px" value=1 integer name[47,49] value[46,47]
    declarations[3]: Declaration[50,67] name="padding-right" name[50,63] value[64,67]
      value: Dimension[64,67] name="px" value=1 integer name[65,67] value[64,65]
  rules[1]: QualifiedRule[68,140] block[69,140]
    prelude: Ident[68,69] value="a"
    declarations[0]: Declaration[70,87] name="margin-bottom" name[70,83] value[84,87]
      value: Dimension[84,87] name="px" value=1 integer name[85,87] value[84,85]
    declarations[1]: Declaration[88,103] name="margin-left" name[88,99] value[100,103]
      value: Dimension[100,103] name="px" value=1 integer name[101,103] value[100,101]
    declarations[2]: Declaration[104,122] name="padding-bottom" name[104,118] value[119,122]
      value: Dimension[119,122] name="px" value=1 integer name[120,122] value[119,120]
    declarations[3]: Declaration[123,139] name="padding-left" name[123,135] value[136,139]
      value: Dimension[136,139] name="px" value=1 integer name[137,139] value[136,137]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-top: 1px;
  margin-right: 1px;
  padding-top: 1px;
  padding-right: 1px;
}
a {
  margin-bottom: 1px;
  margin-left: 1px;
  padding-bottom: 1px;
  padding-left: 1px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:1px;padding:1px}
```

## prints {"mode":"copy"}: code

```
a{margin-top:1px;margin-right:1px;padding-top:1px;padding-right:1px}a{margin-bottom:1px;margin-left:1px;padding-bottom:1px;padding-left:1px}
```
