## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] dimension[6,9|6,7|7,9]integer semicolon[9,10] ident[10,17] colon[17,18] number[18,19]integer semicolon[19,20] ident[20,24] colon[24,25] dimension[25,28|25,26|26,28]integer right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,9] name="top" name[2,5] value[6,9]
      value: Dimension[6,9] name="px" value=1 integer name[7,9] value[6,7]
    declarations[1]: Declaration[10,19] name="z-index" name[10,17] value[18,19]
      value: Number[18,19] value=2 integer value[18,19]
    declarations[2]: Declaration[20,28] name="left" name[20,24] value[25,28]
      value: Dimension[25,28] name="em" value=3 integer name[26,28] value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 1px;
  z-index: 2;
  left: 3em;
}

```

## prints {"mode":"minify"}: code

```
a{z-index:2;top:1px;left:3em}
```

## prints {"mode":"copy"}: code

```
a{top:1px;z-index:2;left:3em}
```
