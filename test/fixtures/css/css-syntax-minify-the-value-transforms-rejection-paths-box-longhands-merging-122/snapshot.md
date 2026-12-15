## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,16|13,14|14,16]integer semicolon[16,17] ident[17,30] colon[30,31] dimension[31,34|31,32|32,34]integer semicolon[34,35] ident[35,47] colon[47,48] dimension[48,51|48,49|49,51]integer semicolon[51,52] ident[52,65] colon[65,66] dimension[66,69|66,67|67,69]integer semicolon[69,70] ident[70,81] colon[81,82] dimension[82,85|82,83|83,85]integer right-curly-bracket[85,86] end=86
```

## parses: tree

```
Stylesheet[0,86]
  rules: QualifiedRule[0,86] block[1,86]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="margin-top" name[2,12] value[13,16]
      value: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
    declarations[1]: Declaration[17,34] name="margin-inline" name[17,30] value[31,34]
      value: Dimension[31,34] name="px" value=9 integer name[32,34] value[31,32]
    declarations[2]: Declaration[35,51] name="margin-right" name[35,47] value[48,51]
      value: Dimension[48,51] name="px" value=2 integer name[49,51] value[48,49]
    declarations[3]: Declaration[52,69] name="margin-bottom" name[52,65] value[66,69]
      value: Dimension[66,69] name="px" value=1 integer name[67,69] value[66,67]
    declarations[4]: Declaration[70,85] name="margin-left" name[70,81] value[82,85]
      value: Dimension[82,85] name="px" value=2 integer name[83,85] value[82,83]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-top: 1px;
  margin-inline: 9px;
  margin-right: 2px;
  margin-bottom: 1px;
  margin-left: 2px;
}

```

## prints {"mode":"minify"}: code

```
a{margin-top:1px;margin-inline:9px;margin-right:2px;margin-bottom:1px;margin-left:2px}
```

## prints {"mode":"copy"}: code

```
a{margin-top:1px;margin-inline:9px;margin-right:2px;margin-bottom:1px;margin-left:2px}
```
