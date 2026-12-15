## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,16] colon[16,17] whitespace[17,18] dimension[18,22|18,20|20,22]integer semicolon[22,23] whitespace[23,24] ident[24,34] colon[34,35] whitespace[35,36] dimension[36,40|36,38|38,40]integer semicolon[40,41] whitespace[41,42] ident[42,55] colon[55,56] whitespace[56,57] dimension[57,61|57,59|59,61]integer semicolon[61,62] whitespace[62,63] right-curly-bracket[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules: QualifiedRule[0,64] block[2,64]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,22] name="margin-right" name[4,16] value[18,22]
      value: Dimension[18,22] name="px" value=10 integer name[20,22] value[18,20]
    declarations[1]: Declaration[24,40] name="margin-top" name[24,34] value[36,40]
      value: Dimension[36,40] name="px" value=20 integer name[38,40] value[36,38]
    declarations[2]: Declaration[42,61] name="margin-bottom" name[42,55] value[57,61]
      value: Dimension[57,61] name="px" value=30 integer name[59,61] value[57,59]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-right: 10px;
  margin-top: 20px;
  margin-bottom: 30px;
}

```

## prints {"mode":"minify"}: code

```
a{margin-right:10px;margin-top:20px;margin-bottom:30px}
```

## prints {"mode":"copy"}: code

```
a { margin-right: 10px; margin-top: 20px; margin-bottom: 30px; }
```
