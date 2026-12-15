## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,8] colon[8,9] dimension[9,13|9,11|11,13]integer semicolon[13,14] whitespace[14,15] ident[15,21] colon[21,22] whitespace[22,23] dimension[23,26|23,24|24,26]integer semicolon[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[5,13] name="top" name[5,8] value[9,13]
      value: Dimension[9,13] name="px" value=15 integer name[11,13] value[9,11]
    declarations[1]: Declaration[15,26] name="bottom" name[15,21] value[23,26]
      value: Dimension[23,26] name="px" value=5 integer name[24,26] value[23,24]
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
 top:15px;
bottom: 5px;}
```
