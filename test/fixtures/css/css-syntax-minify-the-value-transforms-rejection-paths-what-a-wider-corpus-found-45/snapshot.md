## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,14] colon[14,15] number[15,16]integer semicolon[16,17] ident[17,24] colon[24,25] dimension[25,28|25,26|26,28]integer right-curly-bracket[28,29] delim[29,30] ident[30,31] left-curly-bracket[31,32] ident[32,46] colon[46,47] dimension[47,50|47,48|48,50]integer semicolon[50,51] ident[51,63] colon[63,64] dimension[64,67|64,65|65,67]integer semicolon[67,68] ident[68,81] colon[81,82] dimension[82,85|82,83|83,85]integer right-curly-bracket[85,86] end=86
```

## parses: tree

```
Stylesheet[0,86]
  rules[0]: QualifiedRule[0,29] block[2,29]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,16] name="padding-top" name[3,14] value[15,16]
      value: Number[15,16] value=0 integer value[15,16]
    declarations[1]: Declaration[17,28] name="padding" name[17,24] value[25,28]
      value: Dimension[25,28] name="px" value=1 integer name[26,28] value[25,26]
  rules[1]: QualifiedRule[29,86] block[31,86]
    prelude[0]: Delim[29,30] value="."
    prelude[1]: Ident[30,31] value="a"
    declarations[0]: Declaration[32,50] name="padding-bottom" name[32,46] value[47,50]
      value: Dimension[47,50] name="px" value=2 integer name[48,50] value[47,48]
    declarations[1]: Declaration[51,67] name="padding-left" name[51,63] value[64,67]
      value: Dimension[64,67] name="px" value=2 integer name[65,67] value[64,65]
    declarations[2]: Declaration[68,85] name="padding-right" name[68,81] value[82,85]
      value: Dimension[82,85] name="px" value=2 integer name[83,85] value[82,83]
```

## prints {"mode":"beautify"}: code

```
.a {
  padding-top: 0;
  padding: 1px;
}
.a {
  padding-bottom: 2px;
  padding-left: 2px;
  padding-right: 2px;
}

```

## prints {"mode":"minify"}: code

```
.a{padding-top:0;padding:1px}.a{padding-bottom:2px;padding-left:2px;padding-right:2px}
```

## prints {"mode":"copy"}: code

```
.a{padding-top:0;padding:1px}.a{padding-bottom:2px;padding-left:2px;padding-right:2px}
```
