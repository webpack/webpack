## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,4] ident[4,10] colon[10,11] whitespace[11,12] dimension[12,15|12,13|13,15]integer semicolon[15,16] whitespace[16,19] ident[19,22] colon[22,23] whitespace[23,24] dimension[24,28|24,26|26,28]integer semicolon[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[4,15] name="bottom" name[4,10] value[12,15]
      value: Dimension[12,15] name="px" value=5 integer name[13,15] value[12,13]
    declarations[1]: Declaration[19,28] name="top" name[19,22] value[24,28]
      value: Dimension[24,28] name="px" value=15 integer name[26,28] value[24,26]
```

## prints {"mode":"beautify"}: code

```
a {
  bottom: 5px;

  top: 15px;
}

```

## prints {"mode":"minify"}: code

```
a{bottom:5px;top:15px}
```

## prints {"mode":"copy"}: code

```
a{
 bottom: 5px;

 top: 15px;}
```
