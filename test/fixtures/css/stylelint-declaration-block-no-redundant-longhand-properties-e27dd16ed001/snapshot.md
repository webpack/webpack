## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] ident[17,24] semicolon[24,25] whitespace[25,26] ident[26,38] colon[38,39] whitespace[39,40] dimension[40,44|40,42|42,44]integer semicolon[44,45] whitespace[45,46] ident[46,56] colon[56,57] whitespace[57,58] dimension[58,62|58,60|60,62]integer semicolon[62,63] whitespace[63,64] ident[64,77] colon[77,78] whitespace[78,79] dimension[79,83|79,81|81,83]integer semicolon[83,84] whitespace[84,85] right-curly-bracket[85,86] end=86
```

## parses: tree

```
Stylesheet[0,86]
  rules: QualifiedRule[0,86] block[2,86]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,24] name="margin-left" name[4,15] value[17,24]
      value: Ident[17,24] value="inherit"
    declarations[1]: Declaration[26,44] name="margin-right" name[26,38] value[40,44]
      value: Dimension[40,44] name="px" value=10 integer name[42,44] value[40,42]
    declarations[2]: Declaration[46,62] name="margin-top" name[46,56] value[58,62]
      value: Dimension[58,62] name="px" value=20 integer name[60,62] value[58,60]
    declarations[3]: Declaration[64,83] name="margin-bottom" name[64,77] value[79,83]
      value: Dimension[79,83] name="px" value=30 integer name[81,83] value[79,81]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-left: inherit;
  margin-right: 10px;
  margin-top: 20px;
  margin-bottom: 30px;
}

```

## prints {"mode":"minify"}: code

```
a{margin-left:inherit;margin-right:10px;margin-top:20px;margin-bottom:30px}
```

## prints {"mode":"copy"}: code

```
a { margin-left: inherit; margin-right: 10px; margin-top: 20px; margin-bottom: 30px; }
```
