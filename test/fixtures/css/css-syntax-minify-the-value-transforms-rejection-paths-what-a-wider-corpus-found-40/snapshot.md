## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,14] colon[14,15] number[15,16]integer semicolon[16,17] ident[17,28] colon[28,29] dimension[29,32|29,30|30,32]integer semicolon[32,33] ident[33,47] colon[47,48] dimension[48,51|48,49|49,51]integer semicolon[51,52] ident[52,64] colon[64,65] dimension[65,68|65,66|66,68]integer semicolon[68,69] ident[69,82] colon[82,83] dimension[83,86|83,84|84,86]integer right-curly-bracket[86,87] end=87
```

## parses: tree

```
Stylesheet[0,87]
  rules: QualifiedRule[0,87] block[2,87]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,16] name="padding-top" name[3,14] value[15,16]
      value: Number[15,16] value=0 integer value[15,16]
    declarations[1]: Declaration[17,32] name="padding-top" name[17,28] value[29,32]
      value: Dimension[29,32] name="px" value=1 integer name[30,32] value[29,30]
    declarations[2]: Declaration[33,51] name="padding-bottom" name[33,47] value[48,51]
      value: Dimension[48,51] name="px" value=2 integer name[49,51] value[48,49]
    declarations[3]: Declaration[52,68] name="padding-left" name[52,64] value[65,68]
      value: Dimension[65,68] name="px" value=2 integer name[66,68] value[65,66]
    declarations[4]: Declaration[69,86] name="padding-right" name[69,82] value[83,86]
      value: Dimension[83,86] name="px" value=2 integer name[84,86] value[83,84]
```

## prints {"mode":"beautify"}: code

```
.a {
  padding-top: 0;
  padding-top: 1px;
  padding-bottom: 2px;
  padding-left: 2px;
  padding-right: 2px;
}

```

## prints {"mode":"minify"}: code

```
.a{padding-top:0;padding-top:1px;padding-bottom:2px;padding-left:2px;padding-right:2px}
```

## prints {"mode":"copy"}: code

```
.a{padding-top:0;padding-top:1px;padding-bottom:2px;padding-left:2px;padding-right:2px}
```
