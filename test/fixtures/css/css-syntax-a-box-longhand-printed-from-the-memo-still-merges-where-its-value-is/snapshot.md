## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,16|13,14|14,16]integer right-curly-bracket[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,29] colon[29,30] dimension[30,33|30,31|31,33]integer semicolon[33,34] ident[34,46] colon[46,47] dimension[47,50|47,48|48,50]integer semicolon[50,51] ident[51,64] colon[64,65] dimension[65,68|65,66|66,68]integer semicolon[68,69] ident[69,80] colon[80,81] dimension[81,84|81,82|82,84]integer right-curly-bracket[84,85] end=85
```

## parses: tree

```
Stylesheet[0,85]
  rules[0]: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="margin-top" name[2,12] value[13,16]
      value: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
  rules[1]: QualifiedRule[17,85] block[18,85]
    prelude: Ident[17,18] value="b"
    declarations[0]: Declaration[19,33] name="margin-top" name[19,29] value[30,33]
      value: Dimension[30,33] name="px" value=1 integer name[31,33] value[30,31]
    declarations[1]: Declaration[34,50] name="margin-right" name[34,46] value[47,50]
      value: Dimension[47,50] name="px" value=2 integer name[48,50] value[47,48]
    declarations[2]: Declaration[51,68] name="margin-bottom" name[51,64] value[65,68]
      value: Dimension[65,68] name="px" value=3 integer name[66,68] value[65,66]
    declarations[3]: Declaration[69,84] name="margin-left" name[69,80] value[81,84]
      value: Dimension[81,84] name="px" value=4 integer name[82,84] value[81,82]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-top: 1px;
}
b {
  margin-top: 1px;
  margin-right: 2px;
  margin-bottom: 3px;
  margin-left: 4px;
}

```

## prints {"mode":"minify"}: code

```
a{margin-top:1px}b{margin:1px 2px 3px 4px}
```

## prints {"mode":"copy"}: code

```
a{margin-top:1px}b{margin-top:1px;margin-right:2px;margin-bottom:3px;margin-left:4px}
```
