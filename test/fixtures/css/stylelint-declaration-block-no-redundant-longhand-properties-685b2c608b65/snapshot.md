## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,16] colon[16,17] whitespace[17,18] dimension[18,22|18,20|20,22]integer semicolon[22,23] whitespace[23,24] ident[24,37] colon[37,38] whitespace[38,39] dimension[39,43|39,41|41,43]integer semicolon[43,44] whitespace[44,45] ident[45,56] colon[56,57] whitespace[57,58] dimension[58,62|58,60|60,62]integer semicolon[62,63] whitespace[63,64] ident[64,78] colon[78,79] whitespace[79,80] dimension[80,84|80,82|82,84]integer semicolon[84,85] whitespace[85,86] right-curly-bracket[86,87] end=87
```

## parses: tree

```
Stylesheet[0,87]
  rules: QualifiedRule[0,87] block[2,87]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,22] name="padding-left" name[4,16] value[18,22]
      value: Dimension[18,22] name="px" value=10 integer name[20,22] value[18,20]
    declarations[1]: Declaration[24,43] name="padding-right" name[24,37] value[39,43]
      value: Dimension[39,43] name="px" value=10 integer name[41,43] value[39,41]
    declarations[2]: Declaration[45,62] name="padding-top" name[45,56] value[58,62]
      value: Dimension[58,62] name="px" value=20 integer name[60,62] value[58,60]
    declarations[3]: Declaration[64,84] name="padding-bottom" name[64,78] value[80,84]
      value: Dimension[80,84] name="px" value=30 integer name[82,84] value[80,82]
```

## prints {"mode":"beautify"}: code

```
a {
  padding-left: 10px;
  padding-right: 10px;
  padding-top: 20px;
  padding-bottom: 30px;
}

```

## prints {"mode":"minify"}: code

```
a{padding:20px 10px 30px}
```

## prints {"mode":"copy"}: code

```
a { padding-left: 10px; padding-right: 10px; padding-top: 20px; padding-bottom: 30px; }
```
