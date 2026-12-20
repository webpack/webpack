## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,14] colon[14,15] number[15,16]integer right-curly-bracket[16,17] delim[17,18] ident[18,19] left-curly-bracket[19,20] ident[20,34] colon[34,35] number[35,36]integer semicolon[36,37] ident[37,49] colon[49,50] dimension[50,53|50,51|51,53]integer semicolon[53,54] ident[54,67] colon[67,68] dimension[68,71|68,69|69,71]integer right-curly-bracket[71,72] end=72
```

## parses: tree

```
Stylesheet[0,72]
  rules[0]: QualifiedRule[0,17] block[2,17]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,16] name="padding-top" name[3,14] value[15,16]
      value: Number[15,16] value=0 integer value[15,16]
  rules[1]: QualifiedRule[17,72] block[19,72]
    prelude[0]: Delim[17,18] value="."
    prelude[1]: Ident[18,19] value="a"
    declarations[0]: Declaration[20,36] name="padding-bottom" name[20,34] value[35,36]
      value: Number[35,36] value=2 integer value[35,36]
    declarations[1]: Declaration[37,53] name="padding-left" name[37,49] value[50,53]
      value: Dimension[50,53] name="px" value=2 integer name[51,53] value[50,51]
    declarations[2]: Declaration[54,71] name="padding-right" name[54,67] value[68,71]
      value: Dimension[68,71] name="px" value=2 integer name[69,71] value[68,69]
```

## prints {"mode":"beautify"}: code

```
.a {
  padding-top: 0;
}
.a {
  padding-bottom: 2;
  padding-left: 2px;
  padding-right: 2px;
}

```

## prints {"mode":"minify"}: code

```
.a{padding-top:0;padding-bottom:2;padding-left:2px;padding-right:2px}
```

## prints {"mode":"copy"}: code

```
.a{padding-top:0}.a{padding-bottom:2;padding-left:2px;padding-right:2px}
```
