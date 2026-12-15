## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,14] colon[14,15] number[15,16]integer semicolon[16,17] ident[17,31] colon[31,32] dimension[32,35|32,33|33,35]integer semicolon[35,36] ident[36,50] colon[50,51] dimension[51,54|51,52|52,54]integer semicolon[54,55] ident[55,67] colon[67,68] dimension[68,71|68,69|69,71]integer semicolon[71,72] ident[72,85] colon[85,86] dimension[86,89|86,87|87,89]integer right-curly-bracket[89,90] end=90
```

## parses: tree

```
Stylesheet[0,90]
  rules: QualifiedRule[0,90] block[2,90]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,16] name="padding-top" name[3,14] value[15,16]
      value: Number[15,16] value=0 integer value[15,16]
    declarations[1]: Declaration[17,35] name="padding-inline" name[17,31] value[32,35]
      value: Dimension[32,35] name="px" value=1 integer name[33,35] value[32,33]
    declarations[2]: Declaration[36,54] name="padding-bottom" name[36,50] value[51,54]
      value: Dimension[51,54] name="px" value=2 integer name[52,54] value[51,52]
    declarations[3]: Declaration[55,71] name="padding-left" name[55,67] value[68,71]
      value: Dimension[68,71] name="px" value=2 integer name[69,71] value[68,69]
    declarations[4]: Declaration[72,89] name="padding-right" name[72,85] value[86,89]
      value: Dimension[86,89] name="px" value=2 integer name[87,89] value[86,87]
```

## prints {"mode":"beautify"}: code

```
.a {
  padding-top: 0;
  padding-inline: 1px;
  padding-bottom: 2px;
  padding-left: 2px;
  padding-right: 2px;
}

```

## prints {"mode":"minify"}: code

```
.a{padding-top:0;padding-inline:1px;padding-bottom:2px;padding-left:2px;padding-right:2px}
```

## prints {"mode":"copy"}: code

```
.a{padding-top:0;padding-inline:1px;padding-bottom:2px;padding-left:2px;padding-right:2px}
```
