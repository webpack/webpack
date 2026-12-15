## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,16|13,14|14,16]integer semicolon[16,17] ident[17,23] colon[23,24] dimension[24,27|24,25|25,27]integer semicolon[27,28] ident[28,40] colon[40,41] dimension[41,44|41,42|42,44]integer semicolon[44,45] ident[45,58] colon[58,59] dimension[59,62|59,60|60,62]integer semicolon[62,63] ident[63,74] colon[74,75] dimension[75,78|75,76|76,78]integer right-curly-bracket[78,79] end=79
```

## parses: tree

```
Stylesheet[0,79]
  rules: QualifiedRule[0,79] block[1,79]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="margin-top" name[2,12] value[13,16]
      value: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
    declarations[1]: Declaration[17,27] name="margin" name[17,23] value[24,27]
      value: Dimension[24,27] name="px" value=9 integer name[25,27] value[24,25]
    declarations[2]: Declaration[28,44] name="margin-right" name[28,40] value[41,44]
      value: Dimension[41,44] name="px" value=2 integer name[42,44] value[41,42]
    declarations[3]: Declaration[45,62] name="margin-bottom" name[45,58] value[59,62]
      value: Dimension[59,62] name="px" value=1 integer name[60,62] value[59,60]
    declarations[4]: Declaration[63,78] name="margin-left" name[63,74] value[75,78]
      value: Dimension[75,78] name="px" value=2 integer name[76,78] value[75,76]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-top: 1px;
  margin: 9px;
  margin-right: 2px;
  margin-bottom: 1px;
  margin-left: 2px;
}

```

## prints {"mode":"minify"}: code

```
a{margin-top:1px;margin:9px 2px 1px}
```

## prints {"mode":"copy"}: code

```
a{margin-top:1px;margin:9px;margin-right:2px;margin-bottom:1px;margin-left:2px}
```
