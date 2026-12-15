## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] dimension[12,15|12,13|13,15]integer semicolon[15,16] whitespace[16,17] ident[17,28] colon[28,29] whitespace[29,30] dimension[30,33|30,31|31,33]integer semicolon[33,34] whitespace[34,35] ident[35,47] colon[47,48] whitespace[48,49] dimension[49,52|49,50|50,52]integer semicolon[52,53] whitespace[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[2,55]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,15] name="margin" name[4,10] value[12,15]
      value: Dimension[12,15] name="px" value=1 integer name[13,15] value[12,13]
    declarations[1]: Declaration[17,33] name="margin-left" name[17,28] value[30,33]
      value: Dimension[30,33] name="px" value=2 integer name[31,33] value[30,31]
    declarations[2]: Declaration[35,52] name="margin-right" name[35,47] value[49,52]
      value: Dimension[49,52] name="px" value=1 integer name[50,52] value[49,50]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 1px;
  margin-left: 2px;
  margin-right: 1px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:1px 1px 1px 2px}
```

## prints {"mode":"copy"}: code

```
a { margin: 1px; margin-left: 2px; margin-right: 1px; }
```
