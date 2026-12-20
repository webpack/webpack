## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,8] colon[8,9] whitespace[9,10] dimension[10,14|10,12|12,14]integer semicolon[14,15] whitespace[15,17] ident[17,23] colon[23,24] whitespace[24,25] dimension[25,28|25,26|26,28]integer semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[5,14] name="top" name[5,8] value[10,14]
      value: Dimension[10,14] name="px" value=15 integer name[12,14] value[10,12]
    declarations[1]: Declaration[17,28] name="bottom" name[17,23] value[25,28]
      value: Dimension[25,28] name="px" value=5 integer name[26,28] value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 15px;
  bottom: 5px;
}

```

## prints {"mode":"minify"}: code

```
a{top:15px;bottom:5px}
```

## prints {"mode":"copy"}: code

```
a {
 top: 15px;
 bottom: 5px;
}
```
