## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] dimension[17,21|17,19|19,21]integer semicolon[21,22] whitespace[22,23] ident[23,35] colon[35,36] whitespace[36,37] dimension[37,41|37,39|39,41]integer semicolon[41,42] whitespace[42,43] ident[43,53] colon[53,54] whitespace[54,55] dimension[55,59|55,57|57,59]integer semicolon[59,60] whitespace[60,61] ident[61,74] colon[74,75] whitespace[75,76] dimension[76,80|76,78|78,80]integer semicolon[80,81] whitespace[81,82] right-curly-bracket[82,83] end=83
```

## parses: tree

```
Stylesheet[0,83]
  rules: QualifiedRule[0,83] block[2,83]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,21] name="MARGIN-LEFT" name[4,15] value[17,21]
      value: Dimension[17,21] name="px" value=10 integer name[19,21] value[17,19]
    declarations[1]: Declaration[23,41] name="MARGIN-RIGHT" name[23,35] value[37,41]
      value: Dimension[37,41] name="px" value=10 integer name[39,41] value[37,39]
    declarations[2]: Declaration[43,59] name="margin-top" name[43,53] value[55,59]
      value: Dimension[55,59] name="px" value=20 integer name[57,59] value[55,57]
    declarations[3]: Declaration[61,80] name="margin-bottom" name[61,74] value[76,80]
      value: Dimension[76,80] name="px" value=30 integer name[78,80] value[76,78]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-left: 10px;
  margin-right: 10px;
  margin-top: 20px;
  margin-bottom: 30px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:20px 10px 30px}
```

## prints {"mode":"copy"}: code

```
a { MARGIN-LEFT: 10px; MARGIN-RIGHT: 10px; margin-top: 20px; margin-bottom: 30px; }
```
